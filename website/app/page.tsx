'use client';

import { useState, useEffect } from 'react';
import type { Profile, Route } from '@/lib/types';
import { Landing, Onboarding } from '@/components/pages-intro';
import { RecognitionResult } from '@/components/pages-recognition';
import { CourseFinder } from '@/components/pages-finder';

const DEMO_PROFILE: Profile = {
  country: "India",
  qualification: "Indian Bachelor's (4-year, recognized university)",
  grade: "78",
  gradingScale: "Percentage (0–100)",
  languageCert: "IELTS",
  languageScore: "7.0",
  prefLanguage: "English",
};

const BLANK_PROFILE: Profile = {
  country: "",
  qualification: "",
  grade: "",
  gradingScale: "",
  languageCert: "",
  languageScore: "",
  prefLanguage: "Any",
};

export default function App() {
  const [route, setRoute] = useState<Route>('landing');
  const [profile, setProfile] = useState<Profile>(BLANK_PROFILE);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('unipirate:profile');
      if (raw) setProfile(JSON.parse(raw) as Profile);
    } catch {}
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('unipirate:profile', JSON.stringify(profile));
    } catch {}
  }, [profile]);

  const go = (r: Route) => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setRoute(r);
  };

  if (route === 'landing') {
    return (
      <Landing
        onStart={() => {
          setProfile(BLANK_PROFILE);
          go('onboarding');
        }}
        onDemo={() => {
          setProfile(DEMO_PROFILE);
          go('result');
        }}
      />
    );
  }
  if (route === 'onboarding') {
    return (
      <Onboarding
        profile={profile}
        setProfile={setProfile}
        onSubmit={() => go('result')}
        onBack={() => go('landing')}
      />
    );
  }
  if (route === 'result') {
    return (
      <RecognitionResult
        profile={profile}
        onContinue={() => go('finder')}
        onBack={() => go('landing')}
        onEdit={() => go('onboarding')}
      />
    );
  }
  if (route === 'finder') {
    return (
      <CourseFinder
        profile={profile}
        onBack={() => go('landing')}
        onEditProfile={() => go('onboarding')}
      />
    );
  }
  return null;
}
