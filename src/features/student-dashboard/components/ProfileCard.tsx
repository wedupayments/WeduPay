import Image from 'next/image';
import { StudentProfile } from '@/shared/types';

interface ProfileCardProps {
  profile: StudentProfile;
}

export default function ProfileCard({ profile }: ProfileCardProps) {
  return (
    <div className="border border-brand-border bg-white p-5 relative shrink-0">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 shrink-0 border border-brand-border overflow-hidden select-none relative">
          <Image className="object-cover" alt={profile.name} src={profile.avatarUrl} fill sizes="48px" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <h2 className="font-display text-lg font-bold text-black leading-tight">{profile.name}</h2>
            <span className="shrink-0 font-sans text-[11px] text-green-700 bg-green-50 px-2 py-0.5 font-bold border border-green-200">
              {profile.status}
            </span>
          </div>
          <p className="font-mono text-[10px] uppercase text-gray-400 tracking-widest mt-1 truncate">
            ID: {profile.id} · {profile.program}
          </p>
        </div>
      </div>
    </div>
  );
}
