"use client";

import { useState, useEffect } from "react";
import { CommandSelect } from "@/components/command-select";
import { GeneratedAvatar } from "@/components/generated-avatar";
import { useMeetingsFilters } from "../../hooks/use-meetings-filters";
import { fetchAgents } from "@/modules/agents/server/actions";

export const AgentIdFilter = () => {
    const [filters, setFilters] = useMeetingsFilters();
    const [agents, setAgents] = useState<{ id: string; name: string }[]>([]);
    const [agentSearch, setAgentSearch] = useState("");

    useEffect(() => {
        const load = async () => {
            const data = await fetchAgents({
                pageSize: 100,
                search: agentSearch,
            });
            setAgents(data.items);
        };
        load();
    }, [agentSearch]);

    return (
        <CommandSelect
            className="h-9"
            placeholder="Agent"
            onSearchChange={setAgentSearch}
            options={(agents ?? []).map((agent) => ({
                id: agent.id,
                value: agent.id,
                children: (
                    <div className="flex items-center gap-x-2">
                        <GeneratedAvatar
                            seed={agent.name}
                            variant="botttsNeutral"
                            className="size-4"
                        />
                        {agent.name}
                    </div>
                ),
            }))}
            value={filters.agentId}
            onValueChange={(value) => setFilters({ agentId: value })}
        />
    );
};
