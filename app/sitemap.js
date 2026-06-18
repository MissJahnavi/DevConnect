import { connectDB } from '@/lib/db';
import Project from '@/lib/models/Project';

export default async function sitemap() {
  const baseUrl = process.env.NEXTAUTH_URL || 'http://localhost:3000';

  const staticRoutes = [
    {
      url: `${baseUrl}/`,
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: `${baseUrl}/projects`,
      lastModified: new Date(),
      priority: 0.9,
    },
    {
      url: `${baseUrl}/login`,
      lastModified: new Date(),
      priority: 0.5,
    },
    {
      url: `${baseUrl}/register`,
      lastModified: new Date(),
      priority: 0.5,
    },
  ];

  let projectRoutes = [];

  try {
    await connectDB();
    const projects = await Project.find({}, { _id: 1, updatedAt: 1 }).limit(1000).lean();

    projectRoutes = projects.map((project) => ({
      url: `${baseUrl}/projects/${project._id.toString()}`,
      lastModified: project.updatedAt || new Date(),
      priority: 0.7,
    }));
  } catch (err) {
    console.error('Failed to build sitemap project routes', err);
  }

  return [...staticRoutes, ...projectRoutes];
}
