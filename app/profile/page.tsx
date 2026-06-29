'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { clearAuthSession, getStoredAppState, saveProfile } from '@/lib/storage';
import type { Profile } from '@/lib/types';

const emptyProfile: Profile = {
  id: 'profile-1',
  fullName: '',
  businessName: '',
  email: '',
  phone: '',
  language: 'english',
  avatarUrl: '',
  createdAt: new Date().toISOString()
};

export default function ProfilePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<Profile>(emptyProfile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const state = getStoredAppState();
    if (state.profile) {
      setProfile(state.profile);
    }
  }, []);

  const handleChange = (field: keyof Profile, value: string) => {
    setProfile((current) => ({ ...current, [field]: value }));
  };

  const handleUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setProfile((current) => ({ ...current, avatarUrl: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    saveProfile(profile);
    setSaved(true);
  };

  const handleLogout = () => {
    clearAuthSession();
    router.push('/auth');
  };

  return (
    <main className="min-h-screen bg-slate-950 p-6 text-slate-100">
      <div className="mx-auto flex max-w-4xl flex-col gap-6">
        <header>
          <p className="text-sm uppercase tracking-[0.35em] text-emerald-400">Profile</p>
          <h1 className="text-3xl font-semibold">Manage your trader profile</h1>
        </header>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-white/10 bg-white/5 p-6">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/20 text-xl font-semibold">
                {profile.fullName ? profile.fullName.charAt(0) : 'K'}
              </div>
              <div>
                <p className="text-lg font-semibold">{profile.businessName || 'Your business'}</p>
                <p className="text-sm text-slate-400">{profile.email || 'Add your email'}</p>
              </div>
            </div>
            <label className="rounded-full border border-white/10 px-4 py-2 text-sm">
              Upload photo
              <input type="file" accept="image/*" className="hidden" onChange={handleUpload} />
            </label>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <input className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3" placeholder="Full name" value={profile.fullName} onChange={(event) => handleChange('fullName', event.target.value)} />
            <input className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3" placeholder="Business name" value={profile.businessName} onChange={(event) => handleChange('businessName', event.target.value)} />
            <input className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3" placeholder="Email" value={profile.email} onChange={(event) => handleChange('email', event.target.value)} />
            <input className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3" placeholder="Phone number" value={profile.phone} onChange={(event) => handleChange('phone', event.target.value)} />
            <select className="rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3" value={profile.language} onChange={(event) => handleChange('language', event.target.value)}>
              <option value="english">English</option>
              <option value="hausa">Hausa</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button type="submit" className="rounded-full bg-emerald-500 px-5 py-3 font-medium text-slate-950">Save profile</button>
            <button type="button" onClick={handleLogout} className="rounded-full border border-white/10 px-5 py-3 font-medium">Logout</button>
          </div>
          {saved ? <p className="mt-4 text-sm text-emerald-400">Profile updated locally and ready for sync.</p> : null}
        </form>
      </div>
    </main>
  );
}
