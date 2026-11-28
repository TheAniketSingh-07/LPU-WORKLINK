import { initials } from '../../utils/format';

// Shows the uploaded profile photo, or initials when there is none
export default function Avatar({ user, size = 36 }) {
  const style = { width: size, height: size, fontSize: size * 0.38 };
  return user?.profileImage ? (
    <img src={user.profileImage} alt={user.name} style={style} className="shrink-0 rounded-full object-cover" />
  ) : (
    <span style={style} className="grid shrink-0 place-items-center rounded-full bg-brand-soft font-bold text-brand">{initials(user?.name)}</span>
  );
}
