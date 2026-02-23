"use client"

import { useEffect, useState, useRef, useCallback } from "react"
import { useRouter } from "next/navigation"
import { DataTable } from "@/components/data-table";
import { fetchMeetings } from "../server/actions";
import { columns } from "../ui/components/columns";
import { EmptyState } from "@/components/empty-state";
import { LoadingState } from "@/components/loading-state";
import { DataPagination } from "@/modules/agents/ui/components/data-pagination";
import { useMeetingsFilters } from "../hooks/use-meetings-filters";

type MeetingsData = Awaited<ReturnType<typeof fetchMeetings>>;
type MeetingItem = MeetingsData["items"][number];

export const MeetingsView = () => {
    const router = useRouter();
    const [filters, setFilters] = useMeetingsFilters();
    const [data, setData] = useState<MeetingItem[]>([]);
    const [totalPages, setTotalPages] = useState(0);
    const [isLoading, setIsLoading] = useState(true);
    const [isInitialLoad, setIsInitialLoad] = useState(true);
    const abortControllerRef = useRef<AbortController | null>(null);

    const loadData = useCallback(async (search: string, page: number, status: string, agentId: string) => {
        // Cancel previous request
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }
        abortControllerRef.current = new AbortController();

        setIsLoading(true);
        try {
            const result = await fetchMeetings({
                search: search || undefined,
                page,
                status: status || undefined,
                agentId: agentId || undefined,
            });
            setData(result.items);
            setTotalPages(result.totalPages);
        } catch (error) {
            // Ignore abort errors
            if (error instanceof Error && error.name !== 'AbortError') {
                console.error('Failed to fetch meetings:', error);
            }
        } finally {
            setIsLoading(false);
            setIsInitialLoad(false);
        }
    }, []);

    useEffect(() => {
        loadData(filters.search, filters.page, filters.status, filters.agentId);
    }, [filters.search, filters.page, filters.status, filters.agentId, loadData]);

    if (isInitialLoad) {
        return <LoadingState title="Loading meetings" description="This may take a moment" />;
    }

    return (
        <div className="flex-1 pb-4 px-4 md:px-8 flex flex-col gap-y-4">
            <DataTable
                data={data}
                columns={columns}
                onRowClick={(row) => router.push(`/meetings/${row.id}`)}
            />
            <DataPagination
                page={filters.page}
                totalPages={totalPages}
                onPageChange={(page) => setFilters({ page })}
            />
            {!isLoading && data.length === 0 && (
                <EmptyState
                    title="Create your first meeting"
                    description="Schedule a meeting to connect with others. Each meeting lets you collaborate, share ideas, and interact with participants in real time."
                />
            )}
        </div>
    )
}