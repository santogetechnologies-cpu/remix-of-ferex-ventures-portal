import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_SITE_CONTENT,
  type EnquiryRecord,
  type EnquiryStatus,
  type SiteContent,
} from "@/data/defaultContent";

const CONTENT_STORAGE_KEY = "ferex_corporate_cms_content_v2";
const ENQUIRIES_STORAGE_KEY = "ferex_corporate_cms_enquiries_v1";

interface SiteContentContextValue {
  content: SiteContent;
  enquiries: EnquiryRecord[];
  hydrated: boolean;
  updateContent: (updater: (prev: SiteContent) => SiteContent) => void;
  replaceContent: (next: SiteContent) => void;
  resetContent: () => void;
  addEnquiry: (entry: Omit<EnquiryRecord, "id" | "createdAt" | "status">) => EnquiryRecord;
  updateEnquiryStatus: (id: string, status: EnquiryStatus) => void;
  deleteEnquiry: (id: string) => void;
  exportSnapshotJson: () => string;
  importSnapshotJson: (raw: string) => { ok: boolean; error?: string };
}

const SiteContentContext = createContext<SiteContentContextValue | null>(null);

function makeId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function SiteContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<SiteContent>(DEFAULT_SITE_CONTENT);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedContent = window.localStorage.getItem(CONTENT_STORAGE_KEY);
      if (savedContent) {
        const parsed = JSON.parse(savedContent) as Partial<SiteContent>;
        if (parsed && parsed.corporate && Array.isArray(parsed.divisions)) {
          setContent({
            ...DEFAULT_SITE_CONTENT,
            ...parsed,
            corporate: {
              ...DEFAULT_SITE_CONTENT.corporate,
              ...parsed.corporate,
              statutory: {
                ...DEFAULT_SITE_CONTENT.corporate.statutory,
                ...parsed.corporate.statutory,
              },
            },
            contact: {
              ...DEFAULT_SITE_CONTENT.contact,
              ...(parsed.contact ?? {}),
            },
          });
        }
      }
      const savedEnquiries = window.localStorage.getItem(ENQUIRIES_STORAGE_KEY);
      if (savedEnquiries) {
        const parsedEnquiries = JSON.parse(savedEnquiries);
        if (Array.isArray(parsedEnquiries)) {
          setEnquiries(parsedEnquiries as EnquiryRecord[]);
        }
      }
    } catch {
      // Keep verified defaults if localStorage is unavailable or malformed.
    } finally {
      setHydrated(true);
    }
  }, []);

  const persistContent = useCallback((next: SiteContent) => {
    try {
      window.localStorage.setItem(CONTENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors in restricted browsing modes.
    }
  }, []);

  const persistEnquiries = useCallback((next: EnquiryRecord[]) => {
    try {
      window.localStorage.setItem(ENQUIRIES_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors.
    }
  }, []);

  const updateContent = useCallback(
    (updater: (prev: SiteContent) => SiteContent) => {
      setContent((prev) => {
        const next: SiteContent = {
          ...updater(prev),
          lastUpdated: new Date().toISOString().slice(0, 10),
        };
        persistContent(next);
        return next;
      });
    },
    [persistContent],
  );

  const replaceContent = useCallback(
    (next: SiteContent) => {
      const stamped: SiteContent = {
        ...next,
        lastUpdated: new Date().toISOString().slice(0, 10),
      };
      setContent(stamped);
      persistContent(stamped);
    },
    [persistContent],
  );

  const resetContent = useCallback(() => {
    setContent(DEFAULT_SITE_CONTENT);
    try {
      window.localStorage.removeItem(CONTENT_STORAGE_KEY);
    } catch {
      // Ignore.
    }
  }, []);

  const addEnquiry = useCallback(
    (entry: Omit<EnquiryRecord, "id" | "createdAt" | "status">): EnquiryRecord => {
      const record: EnquiryRecord = {
        ...entry,
        id: makeId("enq"),
        createdAt: new Date().toISOString(),
        status: "New",
      };
      setEnquiries((prev) => {
        const next = [record, ...prev];
        persistEnquiries(next);
        return next;
      });
      return record;
    },
    [persistEnquiries],
  );

  const updateEnquiryStatus = useCallback(
    (id: string, status: EnquiryStatus) => {
      setEnquiries((prev) => {
        const next = prev.map((item) => (item.id === id ? { ...item, status } : item));
        persistEnquiries(next);
        return next;
      });
    },
    [persistEnquiries],
  );

  const deleteEnquiry = useCallback(
    (id: string) => {
      setEnquiries((prev) => {
        const next = prev.filter((item) => item.id !== id);
        persistEnquiries(next);
        return next;
      });
    },
    [persistEnquiries],
  );

  const exportSnapshotJson = useCallback(() => {
    return JSON.stringify(
      {
        version: 1,
        exportedAt: new Date().toISOString(),
        content,
        enquiries,
      },
      null,
      2,
    );
  }, [content, enquiries]);

  const importSnapshotJson = useCallback(
    (raw: string): { ok: boolean; error?: string } => {
      try {
        const parsed = JSON.parse(raw) as {
          content?: SiteContent;
          enquiries?: EnquiryRecord[];
        };
        if (parsed.content && parsed.content.corporate && Array.isArray(parsed.content.divisions)) {
          replaceContent(parsed.content);
        } else {
          return { ok: false, error: "Invalid snapshot JSON: missing corporate or divisions data." };
        }
        if (Array.isArray(parsed.enquiries)) {
          setEnquiries(parsed.enquiries);
          persistEnquiries(parsed.enquiries);
        }
        return { ok: true };
      } catch (err) {
        return {
          ok: false,
          error: err instanceof Error ? err.message : "Could not parse JSON file.",
        };
      }
    },
    [replaceContent, persistEnquiries],
  );

  const value = useMemo<SiteContentContextValue>(
    () => ({
      content,
      enquiries,
      hydrated,
      updateContent,
      replaceContent,
      resetContent,
      addEnquiry,
      updateEnquiryStatus,
      deleteEnquiry,
      exportSnapshotJson,
      importSnapshotJson,
    }),
    [
      content,
      enquiries,
      hydrated,
      updateContent,
      replaceContent,
      resetContent,
      addEnquiry,
      updateEnquiryStatus,
      deleteEnquiry,
      exportSnapshotJson,
      importSnapshotJson,
    ],
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext);
  if (!ctx) {
    throw new Error("useSiteContent must be used inside SiteContentProvider");
  }
  return ctx;
}
