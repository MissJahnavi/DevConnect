import Link from 'next/link';
import Image from 'next/image';
import TechBadge from '@/components/ui/TechBadge';

function truncate(text, length) {
  if (!text) return '';
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '…';
}

export default function ProjectCard({ project }) {
  const owner = project.owner || {};
  const techStack = project.techStack || [];
  const rolesNeeded = project.rolesNeeded || [];
  const visibleTech = techStack.slice(0, 4);
  const extraTechCount = techStack.length - visibleTech.length;

  return (
    <div className="flex h-full flex-col bg-white border border-gray-200 rounded-xl p-5 hover:border-gray-300 transition-all">
      <div className="flex flex-wrap items-center gap-1.5">
        <TechBadge label={project.status} type="status" />
        <TechBadge label={project.difficulty} type="difficulty" />
      </div>

      <Link href={`/projects/${project._id}`} className="mt-2.5 block">
        <h3 className="text-base font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2">
          {project.title}
        </h3>
      </Link>

      <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 mt-1.5">
        {truncate(project.description, 120)}
      </p>

      <div className="flex flex-wrap gap-1.5 mt-3">
        {visibleTech.map((tech) => (
          <TechBadge key={tech} label={tech} type="tech" />
        ))}
        {extraTechCount > 0 && (
          <span className="inline-flex items-center text-xs text-gray-400 font-medium px-1">
            +{extraTechCount} more
          </span>
        )}
      </div>

      {rolesNeeded.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-2">
          {rolesNeeded.map((role) => (
            <TechBadge key={role} label={role} type="role" />
          ))}
        </div>
      )}

      <div className="flex-1" />

      <div className="border-t border-gray-100 mt-4 pt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {owner.avatar ? (
            <Image
              src={owner.avatar}
              alt={owner.name || 'Owner'}
              width={20}
              height={20}
              className="rounded-full"
            />
          ) : (
            <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-[10px] font-semibold text-white">
              {owner.name?.[0]?.toUpperCase() || '?'}
            </div>
          )}
          <span className="text-xs text-gray-500 truncate max-w-[100px]">
            {owner.name || 'Unknown'}
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs text-gray-400">
          <span>{(project.members || []).length} members</span>
          <span>
            {project.createdAt
              ? new Date(project.createdAt).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                })
              : ''}
          </span>
        </div>
      </div>
    </div>
  );
}
