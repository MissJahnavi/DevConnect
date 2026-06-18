import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { connectDB } from '@/lib/db';
import User from '@/lib/models/User';
import ProfileEditForm from '@/components/profile/ProfileEditForm';

export const metadata = {
  title: 'Edit Profile',
};

export default async function EditProfilePage() {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    redirect('/login');
  }

  await connectDB();

  const user = await User.findById(session.user.id).select('-password').lean();

  const initialData = {
    _id: user._id.toString(),
    name: user.name,
    bio: user.bio,
    skills: user.skills,
    githubUrl: user.githubUrl,
    portfolioUrl: user.portfolioUrl,
    avatar: user.avatar,
  };

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">Edit Profile</h1>
      <p className="text-sm text-gray-500 mt-1">Keep your profile up to date for other developers.</p>

      <div className="bg-white border border-gray-200 rounded-xl p-5 mt-8">
        <ProfileEditForm initialData={initialData} />
      </div>
    </div>
  );
}
