import React, { useMemo, useState } from 'react';
import {
  Calendar,
  Columns3,
  GitCompare,
  Handshake,
  Mail,
  Plus,
  Search,
  Table2,
  Trash2,
} from 'lucide-react';
import { GLOBAL_KOL_DATABASE } from '../../data/kolDatabase';
import {
  CollaborationRecord,
  CollaborationStatus,
  KOLProfile,
} from '../../types/kol';
import { formatCompactNumber, formatEngagement } from '../../utils/kolAnalytics';
import { CreatorAvatar } from '../common/CreatorAvatar';
import { KoalaEmptyState } from '../common/KoalaMascot';

// ================= SHORTLIST VIEW =================
interface ShortlistViewProps {
  shortlistIds: string[];
  onRemoveShortlist: (kol: KOLProfile) => void;
  onCompareKOLs: (kolIds: string[]) => void;
  onViewProfile: (kol: KOLProfile) => void;
  onMoveToCollaboration: (kol: KOLProfile) => void;
  onGoDiscovery: () => void;
}

export const ShortlistView: React.FC<ShortlistViewProps> = ({
  shortlistIds,
  onRemoveShortlist,
  onCompareKOLs,
  onViewProfile,
  onMoveToCollaboration,
  onGoDiscovery,
}) => {
  const [search, setSearch] = useState('');

  const savedKOLs = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GLOBAL_KOL_DATABASE.filter(
      (k) =>
        shortlistIds.includes(k.id) &&
        (!q ||
          k.name.toLowerCase().includes(q) ||
          k.username.toLowerCase().includes(q) ||
          k.country.toLowerCase().includes(q) ||
          k.category.toLowerCase().includes(q))
    );
  }, [shortlistIds, search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
            My Shortlist
          </h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">
            Saved KOL candidates persisted automatically for campaign comparison and outreach.
          </p>
        </div>

        {savedKOLs.length >= 2 && (
          <button
            type="button"
            onClick={() => onCompareKOLs(savedKOLs.slice(0, 4).map((k) => k.id))}
            className="px-4 py-2.5 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
          >
            <GitCompare className="w-4 h-4" />
            Compare Shortlisted KOLs
          </button>
        )}
      </div>

      {shortlistIds.length > 0 && (
        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-3.5 shadow-sm">
          <div className="relative max-w-md">
            <Search className="w-4 h-4 text-[#6F874B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search saved influencers..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/35 text-sm focus:outline-none focus:border-[#315C35]"
            />
          </div>
        </div>
      )}

      {shortlistIds.length === 0 ? (
        <KoalaEmptyState
          title="Your KOL Shortlist is Empty"
          description="Browse the Global KOL Discovery directory and save promising Indonesian or international influencers to compare and manage collaborations."
          actionLabel="Explore KOL Discovery"
          onAction={onGoDiscovery}
        />
      ) : savedKOLs.length === 0 ? (
        <KoalaEmptyState
          title="No Saved KOLs Match Your Search"
          description="Clear the search query to view all influencers in your shortlist."
          actionLabel="Clear Search"
          onAction={() => setSearch('')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {savedKOLs.map((kol) => (
            <div
              key={kol.id}
              className="bg-white rounded-2xl border border-[#A5B68C]/35 p-5 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <CreatorAvatar
                      name={kol.name}
                      bg={kol.avatarBg}
                      accent={kol.avatarAccent}
                      flag={kol.flag}
                      size="md"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display font-bold text-base text-[#223D32] truncate">
                        {kol.name}
                      </h3>
                      <p className="text-xs text-[#6F874B] truncate">{kol.username}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveShortlist(kol)}
                    aria-label={`Remove ${kol.name} from shortlist`}
                    className="p-2 rounded-xl text-[#B85D43] hover:bg-[#B85D43]/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-xs text-[#263329]/75 mb-3">
                  {kol.country} · {kol.category} · {kol.primaryPlatform}
                </p>

                <div className="grid grid-cols-3 gap-2 bg-[#F7F7F0] rounded-xl p-3 border border-[#E6EDDC] text-center">
                  <div>
                    <p className="text-[11px] text-[#263329]/65">Followers</p>
                    <p className="text-xs font-bold text-[#223D32] font-mono-tabular">
                      {formatCompactNumber(kol.followers)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#263329]/65">ER</p>
                    <p className="text-xs font-bold text-[#315C35] font-mono-tabular">
                      {formatEngagement(kol.engagementRate)}
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#263329]/65">Auth</p>
                    <p className="text-xs font-bold text-[#223D32] font-mono-tabular">
                      {kol.authenticityScore}%
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E6EDDC]">
                <button
                  type="button"
                  onClick={() => onViewProfile(kol)}
                  className="py-2 rounded-xl bg-[#F7F7F0] hover:bg-[#E6EDDC] text-[#223D32] text-xs font-semibold cursor-pointer"
                >
                  View Profile
                </button>
                <button
                  type="button"
                  onClick={() => onMoveToCollaboration(kol)}
                  className="py-2 rounded-xl bg-[#315C35] hover:bg-[#223D32] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Handshake className="w-3.5 h-3.5" />
                  Collaborate
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ================= COLLABORATION MANAGEMENT VIEW =================
interface CollaborationManagementProps {
  records: CollaborationRecord[];
  onUpsertRecord: (record: CollaborationRecord) => void;
  onAddNewRecord: (kolId: string) => void;
}

const STAGES: CollaborationStatus[] = [
  'Shortlisted',
  'Contacted',
  'Negotiation',
  'Collaborating',
  'Completed',
];

export const CollaborationManagementView: React.FC<CollaborationManagementProps> = ({
  records,
  onUpsertRecord,
  onAddNewRecord,
}) => {
  const [viewMode, setViewMode] = useState<'kanban' | 'table'>('kanban');
  const [editingRecord, setEditingRecord] = useState<CollaborationRecord | null>(null);
  const [newNote, setNewNote] = useState('');
  const [addKolId, setAddKolId] = useState(GLOBAL_KOL_DATABASE[0].id);

  const availableToAdd = GLOBAL_KOL_DATABASE.filter(
    (k) => !records.some((r) => r.kolId === k.id)
  );

  const handleStageChange = (record: CollaborationRecord, nextStatus: CollaborationStatus) => {
    const updated: CollaborationRecord = {
      ...record,
      status: nextStatus,
      history: [
        {
          id: `h-${Date.now()}`,
          date: new Date().toISOString().slice(0, 10),
          action: `Stage moved to ${nextStatus}`,
          note: `Updated collaboration status from ${record.status} to ${nextStatus}.`,
        },
        ...record.history,
      ],
    };
    onUpsertRecord(updated);
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRecord) return;
    const updated: CollaborationRecord = {
      ...editingRecord,
      history: newNote.trim()
        ? [
            {
              id: `h-${Date.now()}`,
              date: new Date().toISOString().slice(0, 10),
              action: 'Note added',
              note: newNote.trim(),
            },
            ...editingRecord.history,
          ]
        : editingRecord.history,
    };
    onUpsertRecord(updated);
    setNewNote('');
    setEditingRecord(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#223D32]">
            Collaboration Management
          </h1>
          <p className="text-sm text-[#263329]/70 mt-0.5">
            Track outreach, negotiation notes, contact details, and campaign stages across all KOL partners.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {availableToAdd.length > 0 && (
            <div className="flex items-center gap-2">
              <select
                value={availableToAdd.some((k) => k.id === addKolId) ? addKolId : availableToAdd[0].id}
                onChange={(e) => setAddKolId(e.target.value)}
                className="px-3 py-2 rounded-xl bg-white border border-[#A5B68C]/40 text-xs font-medium text-[#223D32]"
              >
                {availableToAdd.map((k) => (
                  <option key={k.id} value={k.id}>
                    {k.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() =>
                  onAddNewRecord(
                    availableToAdd.some((k) => k.id === addKolId)
                      ? addKolId
                      : availableToAdd[0].id
                  )
                }
                className="px-3.5 py-2 rounded-xl bg-[#315C35] text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <Plus className="w-3.5 h-3.5" />
                Add KOL
              </button>
            </div>
          )}

          <div className="inline-flex p-1 bg-white rounded-xl border border-[#A5B68C]/35">
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'kanban'
                  ? 'bg-[#315C35] text-white'
                  : 'text-[#263329]/75 hover:text-[#223D32]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              Kanban
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-[#315C35] text-white'
                  : 'text-[#263329]/75 hover:text-[#223D32]'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              Table
            </button>
          </div>
        </div>
      </div>

      {/* Kanban Board */}
      {viewMode === 'kanban' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-4">
          {STAGES.map((stage) => {
            const stageRecords = records.filter((r) => r.status === stage);
            return (
              <div
                key={stage}
                className="bg-[#E6EDDC]/45 rounded-2xl border border-[#A5B68C]/35 p-3.5 space-y-3 min-h-[280px]"
              >
                <div className="flex items-center justify-between px-1">
                  <h2 className="font-display font-bold text-sm text-[#223D32]">{stage}</h2>
                  <span className="font-mono-tabular text-xs font-semibold text-[#315C35]">
                    {stageRecords.length}
                  </span>
                </div>

                <div className="space-y-3">
                  {stageRecords.map((rec) => {
                    const kol = GLOBAL_KOL_DATABASE.find((k) => k.id === rec.kolId);
                    if (!kol) return null;
                    return (
                      <div
                        key={rec.kolId}
                        className="bg-white rounded-xl p-3.5 border border-[#A5B68C]/35 shadow-sm space-y-2.5"
                      >
                        <div className="flex items-center gap-2.5">
                          <CreatorAvatar
                            name={kol.name}
                            bg={kol.avatarBg}
                            accent={kol.avatarAccent}
                            flag={kol.flag}
                            size="sm"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#223D32] truncate">{kol.name}</p>
                            <p className="text-[11px] text-[#6F874B] truncate">{rec.campaignName}</p>
                          </div>
                        </div>

                        <p className="text-[11px] text-[#263329]/75 line-clamp-2">{rec.notes}</p>

                        <div className="text-[11px] text-[#263329]/65 space-y-0.5">
                          <p className="truncate flex items-center gap-1">
                            <Mail className="w-3 h-3 shrink-0" />
                            {rec.contactInfo}
                          </p>
                          <p className="flex items-center gap-1">
                            <Calendar className="w-3 h-3 shrink-0" />
                            {rec.contactDate}
                          </p>
                        </div>

                        <div className="pt-2 border-t border-[#E6EDDC] flex items-center justify-between gap-2">
                          <select
                            value={rec.status}
                            onChange={(e) =>
                              handleStageChange(rec, e.target.value as CollaborationStatus)
                            }
                            className="px-2 py-1 rounded-lg bg-[#F7F7F0] border border-[#A5B68C]/35 text-[11px] font-medium text-[#223D32]"
                          >
                            {STAGES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>

                          <button
                            type="button"
                            onClick={() => setEditingRecord(rec)}
                            className="text-[11px] font-semibold text-[#315C35] hover:underline cursor-pointer"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-[#A5B68C]/35 p-5 shadow-sm overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-[#E6EDDC] text-xs font-semibold text-[#6F874B]">
                <th className="py-2.5 pr-4">Influencer</th>
                <th className="py-2.5 px-3">Campaign</th>
                <th className="py-2.5 px-3">Contact Info</th>
                <th className="py-2.5 px-3">Contact Date</th>
                <th className="py-2.5 px-3">Stage</th>
                <th className="py-2.5 pl-3 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6EDDC] text-sm">
              {records.map((rec) => {
                const kol = GLOBAL_KOL_DATABASE.find((k) => k.id === rec.kolId);
                if (!kol) return null;
                return (
                  <tr key={rec.kolId}>
                    <td className="py-3 pr-4 font-semibold text-[#223D32]">
                      {kol.flag} {kol.name}
                    </td>
                    <td className="py-3 px-3 text-xs text-[#263329]/80">{rec.campaignName}</td>
                    <td className="py-3 px-3 text-xs text-[#6F874B]">{rec.contactInfo}</td>
                    <td className="py-3 px-3 text-xs font-mono-tabular">{rec.contactDate}</td>
                    <td className="py-3 px-3">
                      <select
                        value={rec.status}
                        onChange={(e) =>
                          handleStageChange(rec, e.target.value as CollaborationStatus)
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-[#F7F7F0] border border-[#A5B68C]/35 text-xs font-semibold text-[#223D32]"
                      >
                        {STAGES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3 pl-3 text-right">
                      <button
                        type="button"
                        onClick={() => setEditingRecord(rec)}
                        className="px-3 py-1.5 rounded-lg bg-[#E6EDDC] text-[#223D32] text-xs font-semibold hover:bg-[#315C35] hover:text-white transition-colors cursor-pointer"
                      >
                        Edit & History
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Edit & Collaboration History Modal */}
      {editingRecord && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-[#A5B68C]/40 max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-[#223D32]">
                Collaboration Record —{' '}
                {GLOBAL_KOL_DATABASE.find((k) => k.id === editingRecord.kolId)?.name}
              </h3>
              <button
                type="button"
                onClick={() => setEditingRecord(null)}
                className="text-xs font-semibold text-[#6F874B] hover:text-[#223D32] cursor-pointer"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSaveDetails} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#223D32] mb-1">
                  Campaign Name
                </label>
                <input
                  type="text"
                  value={editingRecord.campaignName}
                  onChange={(e) =>
                    setEditingRecord({ ...editingRecord, campaignName: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#223D32] mb-1">
                    Contact Info
                  </label>
                  <input
                    type="text"
                    value={editingRecord.contactInfo}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, contactInfo: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#223D32] mb-1">
                    Contact Date
                  </label>
                  <input
                    type="date"
                    value={editingRecord.contactDate}
                    onChange={(e) =>
                      setEditingRecord({ ...editingRecord, contactDate: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#223D32] mb-1">
                  Collaboration Notes
                </label>
                <textarea
                  rows={2}
                  value={editingRecord.notes}
                  onChange={(e) =>
                    setEditingRecord({ ...editingRecord, notes: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#223D32] mb-1">
                  Log New History Update (Optional)
                </label>
                <input
                  type="text"
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  placeholder="e.g., Sent brief & rate card proposal..."
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F7F7F0] border border-[#A5B68C]/40 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditingRecord(null)}
                  className="px-4 py-2 rounded-xl border border-[#A5B68C]/50 text-xs font-semibold text-[#223D32] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#315C35] text-white text-xs font-semibold hover:bg-[#223D32] cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </form>

            <div className="pt-4 border-t border-[#E6EDDC]">
              <h4 className="text-xs font-bold text-[#223D32] mb-2.5">
                Collaboration History
              </h4>
              <div className="space-y-2 max-h-44 overflow-y-auto">
                {editingRecord.history.map((item) => (
                  <div
                    key={item.id}
                    className="p-2.5 rounded-xl bg-[#F7F7F0] border border-[#E6EDDC] text-xs"
                  >
                    <div className="flex justify-between font-semibold text-[#223D32]">
                      <span>{item.action}</span>
                      <span className="font-mono-tabular text-[#6F874B]">{item.date}</span>
                    </div>
                    <p className="text-[#263329]/75 mt-0.5">{item.note}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
