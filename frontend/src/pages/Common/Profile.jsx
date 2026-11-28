import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Camera, LogOut } from 'lucide-react';
import { authApi } from '../../services/endpoints';
import { passwordSchema, profileSchema } from '../../schemas';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useAction } from '../../hooks/useData';
import { Avatar, Button, Card, Input, PageHeader } from '../../components/ui';

// Crops the picked photo to a 256px square and compresses it before upload
const resizePhoto = (file) => new Promise((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = Object.assign(document.createElement('canvas'), { width: 256, height: 256 });
      canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 256, 256);
      resolve(canvas.toDataURL('image/jpeg', 0.85));
    };
    img.onerror = reject;
    img.src = reader.result;
  };
  reader.onerror = reject;
  reader.readAsDataURL(file);
});

const Static = ({ label, value }) => (
  <div className="mb-4"><div className="mb-1 text-xs text-muted">{label}</div><div className="min-h-[42px] rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm">{value || '-'}</div></div>
);

export default function Profile() {
  const { user, setUser, logout } = useAuth();
  const toast = useToast();
  const fileRef = useRef();
  const [editing, setEditing] = useState(false);
  const update = useAction(authApi.updateProfile, { success: 'Profile updated', onSuccess: (u) => { setUser(u); setEditing(false); } });
  const profile = useForm({ resolver: zodResolver(profileSchema), defaultValues: { name: user.name, course: user.course || '', semester: user.semester || '' } });
  const password = useForm({ resolver: zodResolver(passwordSchema), defaultValues: { current: '', next: '', confirm: '' } });
  const changePw = useAction(authApi.changePassword, { success: 'Password changed', onSuccess: () => password.reset() });
  useEffect(() => { if (!editing) profile.reset({ name: user.name, course: user.course || '', semester: user.semester || '' }); }, [editing, user, profile]);

  const onPhoto = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) return toast.error('Please choose an image file');
    try { update.mutate({ profileImage: await resizePhoto(file) }); } catch { toast.error('Could not read that image'); }
  };

  return (
    <>
      <PageHeader title="My Profile" subtitle="Manage your account and preferences.">
        {editing ? <div className="flex gap-2"><Button variant="outline" onClick={() => setEditing(false)}>Cancel</Button><Button form="profile-form" loading={update.isPending}>Save</Button></div> : <Button onClick={() => setEditing(true)}>Edit Profile</Button>}
      </PageHeader>
      <Card className="flex flex-col gap-8 p-6 sm:flex-row">
        <div className="flex flex-col items-center gap-3">
          <div className="group relative"><Avatar user={user} size={130} />
            <button onClick={() => fileRef.current.click()} aria-label="Change photo" className="absolute inset-0 grid place-items-center rounded-full bg-black/45 text-white opacity-0 transition group-hover:opacity-100"><Camera /></button>
          </div>
          <input ref={fileRef} type="file" accept="image/*" hidden onChange={onPhoto} />
          <button onClick={() => fileRef.current.click()} className="text-sm font-semibold text-brand hover:underline">Change Photo</button>
        </div>
        <form id="profile-form" onSubmit={profile.handleSubmit((v) => update.mutate(v))} noValidate className="grid flex-1 gap-x-5 sm:grid-cols-2">
          {editing ? <Input label="Full Name" error={profile.formState.errors.name} {...profile.register('name')} /> : <Static label="Full Name" value={user.name} />}
          <Static label="University ID" value={user.universityId} />
          <Static label="Email" value={user.email} />
          <Static label="Role" value={<span className="capitalize">{user.role}</span>} />
          <Static label="Department" value={user.department?.name} />
          {user.role === 'student' && (editing ? <><Input label="Program" {...profile.register('course')} /><Input label="Semester" {...profile.register('semester')} /></> : <><Static label="Program" value={user.course} /><Static label="Semester" value={user.semester} /></>)}
        </form>
      </Card>
      <h2 className="mb-3 mt-8 text-lg font-bold">Change password</h2>
      <Card>
        <form onSubmit={password.handleSubmit((v) => changePw.mutate(v))} noValidate className="grid gap-x-4 sm:grid-cols-3">
          <Input label="Current password" type="password" error={password.formState.errors.current} {...password.register('current')} />
          <Input label="New password" type="password" error={password.formState.errors.next} {...password.register('next')} />
          <Input label="Confirm new password" type="password" error={password.formState.errors.confirm} {...password.register('confirm')} />
          <div><Button loading={changePw.isPending}>Change password</Button></div>
        </form>
      </Card>
      <div className="mt-8"><Button variant="danger" onClick={logout}><LogOut size={16} />Log out</Button></div>
    </>
  );
}
