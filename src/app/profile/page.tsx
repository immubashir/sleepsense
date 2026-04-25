'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';

export default function ProfilePage() {
  const { data: session, status, update } = useSession();

  const [name, setName] = useState('');
  const [editing, setEditing] = useState(false);
  const [profilePic, setProfilePic] = useState<string | null>(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || '');
      setProfilePic(session.user.image || null);
    }
  }, [session]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        setProfilePic(base64);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveProfile = async () => {
    const res = await fetch('/api/profile/update', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: session?.user?.email,
        name,
        image: profilePic,
      }),
    });

    const result = await res.json();
    if (res.ok) {
      setEditing(false);
      setMessage('✅ Profile updated!');
      update(); // Refresh session
    } else {
      setMessage('❌ Failed to update profile');
    }

    setTimeout(() => setMessage(''), 3000);
  };

  if (status === 'loading') return <div className="p-4">Loading...</div>;
  if (!session) return <div className="p-4">Please sign in to view your profile.</div>;

  return (
    <div className="p-6 max-w-2xl w-full">
      <h1 className="text-3xl font-bold mb-6">Your Profile</h1>

      {message && <p className="mb-4 text-sm text-center">{message}</p>}

      <div className="flex items-center gap-4 mb-6">
        <div className="w-24 h-24 rounded-full overflow-hidden bg-gray-200 border">
          {profilePic ? (
            <img src={profilePic} alt="Profile" className="object-cover w-full h-full" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">No image</div>
          )}
        </div>
        <div>
          <label className="text-sm font-medium text-gray-700 block mb-1">Change Profile Picture</label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </div>
      </div>

      <div className="mb-6">
        <label className="text-sm font-medium text-gray-700 block mb-1">Name</label>
        {editing ? (
          <div className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border px-3 py-1 rounded-md w-full"
            />
            <button
              onClick={saveProfile}
              className="bg-blue-600 text-white px-4 rounded-md"
            >
              Save
            </button>
          </div>
        ) : (
          <div className="flex justify-between items-center">
            <p className="text-lg">{name}</p>
            <button
              onClick={() => setEditing(true)}
              className="text-blue-600 hover:underline"
            >
              Edit
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
