import React, { createContext, useContext, useMemo, useState } from 'react';
import {
  INITIAL_ACTIVITIES,
  INITIAL_ARTICLES,
  INITIAL_BENEFICIARIES,
  INITIAL_BLOOD_REPORTS,
  INITIAL_BLOOD_REQUESTS,
  INITIAL_CAMPAIGN_APPLICATIONS,
  INITIAL_CAMPAIGNS,
  INITIAL_DIRECTORY,
  INITIAL_DONORS,
  INITIAL_GRATITUDE,
  INITIAL_LOGS,
  INITIAL_REMINDERS,
  INITIAL_SETTINGS,
  INITIAL_TRANSACTIONS,
  INITIAL_USERS,
  INITIAL_VOLUNTEERS,
} from '../data/demoData';
import {
  ActivityLog,
  AdminUser,
  AwarenessArticle,
  Beneficiary,
  BloodGroupReport,
  BloodRequest,
  Campaign,
  CampaignApplication,
  DemoRole,
  DirectoryEntry,
  Donor,
  FinanceTransaction,
  GratitudeMessage,
  OrganizationSettings,
  ReminderItem,
  SocialActivity,
  Volunteer,
} from '../types';

interface DemoAppContextValue {
  demoRole: DemoRole;
  setDemoRole: (role: DemoRole) => void;
  donors: Donor[];
  setDonors: React.Dispatch<React.SetStateAction<Donor[]>>;
  bloodRequests: BloodRequest[];
  setBloodRequests: React.Dispatch<React.SetStateAction<BloodRequest[]>>;
  activities: SocialActivity[];
  setActivities: React.Dispatch<React.SetStateAction<SocialActivity[]>>;
  campaigns: Campaign[];
  setCampaigns: React.Dispatch<React.SetStateAction<Campaign[]>>;
  campaignApplications: CampaignApplication[];
  setCampaignApplications: React.Dispatch<React.SetStateAction<CampaignApplication[]>>;
  articles: AwarenessArticle[];
  bloodReports: BloodGroupReport[];
  setBloodReports: React.Dispatch<React.SetStateAction<BloodGroupReport[]>>;
  directory: DirectoryEntry[];
  setDirectory: React.Dispatch<React.SetStateAction<DirectoryEntry[]>>;
  volunteers: Volunteer[];
  setVolunteers: React.Dispatch<React.SetStateAction<Volunteer[]>>;
  beneficiaries: Beneficiary[];
  setBeneficiaries: React.Dispatch<React.SetStateAction<Beneficiary[]>>;
  transactions: FinanceTransaction[];
  setTransactions: React.Dispatch<React.SetStateAction<FinanceTransaction[]>>;
  gratitudeMessages: GratitudeMessage[];
  setGratitudeMessages: React.Dispatch<React.SetStateAction<GratitudeMessage[]>>;
  users: AdminUser[];
  setUsers: React.Dispatch<React.SetStateAction<AdminUser[]>>;
  reminders: ReminderItem[];
  setReminders: React.Dispatch<React.SetStateAction<ReminderItem[]>>;
  logs: ActivityLog[];
  addLog: (action: string, module: string, record: string) => void;
  settings: OrganizationSettings;
  setSettings: React.Dispatch<React.SetStateAction<OrganizationSettings>>;
  currentDonor: Donor;
  toggleCurrentDonorAvailability: () => void;
}

const DemoAppContext = createContext<DemoAppContextValue | null>(null);

export const DemoAppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [demoRole, setDemoRole] = useState<DemoRole>('super_admin');
  const [donors, setDonors] = useState<Donor[]>(INITIAL_DONORS);
  const [bloodRequests, setBloodRequests] = useState<BloodRequest[]>(INITIAL_BLOOD_REQUESTS);
  const [activities, setActivities] = useState<SocialActivity[]>(INITIAL_ACTIVITIES);
  const [campaigns, setCampaigns] = useState<Campaign[]>(INITIAL_CAMPAIGNS);
  const [campaignApplications, setCampaignApplications] = useState<CampaignApplication[]>(INITIAL_CAMPAIGN_APPLICATIONS);
  const [articles] = useState<AwarenessArticle[]>(INITIAL_ARTICLES);
  const [bloodReports, setBloodReports] = useState<BloodGroupReport[]>(INITIAL_BLOOD_REPORTS);
  const [directory, setDirectory] = useState<DirectoryEntry[]>(INITIAL_DIRECTORY);
  const [volunteers, setVolunteers] = useState<Volunteer[]>(INITIAL_VOLUNTEERS);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(INITIAL_BENEFICIARIES);
  const [transactions, setTransactions] = useState<FinanceTransaction[]>(INITIAL_TRANSACTIONS);
  const [gratitudeMessages, setGratitudeMessages] = useState<GratitudeMessage[]>(INITIAL_GRATITUDE);
  const [users, setUsers] = useState<AdminUser[]>(INITIAL_USERS);
  const [reminders, setReminders] = useState<ReminderItem[]>(INITIAL_REMINDERS);
  const [logs, setLogs] = useState<ActivityLog[]>(INITIAL_LOGS);
  const [settings, setSettings] = useState<OrganizationSettings>(INITIAL_SETTINGS);

  const roleLabels: Record<DemoRole, string> = {
    super_admin: 'Super Admin',
    editor: 'Editor',
    contributor: 'Contributor',
    guest: 'Guest',
  };

  const addLog = (action: string, module: string, record: string) => {
    const now = new Date();
    const date = now.toISOString().slice(0, 10);
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    setLogs((prev) => [
      {
        id: `log-${Date.now()}`,
        user: 'ডেমো ব্যবহারকারী',
        role: roleLabels[demoRole],
        action,
        module,
        record,
        date,
        time,
      },
      ...prev,
    ]);
  };

  const currentDonor = useMemo(() => donors[0] ?? INITIAL_DONORS[0], [donors]);

  const toggleCurrentDonorAvailability = () => {
    setDonors((prev) =>
      prev.map((d, idx) => (idx === 0 ? { ...d, available: !d.available } : d))
    );
  };

  const value: DemoAppContextValue = {
    demoRole,
    setDemoRole,
    donors,
    setDonors,
    bloodRequests,
    setBloodRequests,
    activities,
    setActivities,
    campaigns,
    setCampaigns,
    campaignApplications,
    setCampaignApplications,
    articles,
    bloodReports,
    setBloodReports,
    directory,
    setDirectory,
    volunteers,
    setVolunteers,
    beneficiaries,
    setBeneficiaries,
    transactions,
    setTransactions,
    gratitudeMessages,
    setGratitudeMessages,
    users,
    setUsers,
    reminders,
    setReminders,
    logs,
    addLog,
    settings,
    setSettings,
    currentDonor,
    toggleCurrentDonorAvailability,
  };

  return <DemoAppContext.Provider value={value}>{children}</DemoAppContext.Provider>;
};

export function useDemoApp(): DemoAppContextValue {
  const ctx = useContext(DemoAppContext);
  if (!ctx) throw new Error('useDemoApp must be used inside DemoAppProvider');
  return ctx;
}
