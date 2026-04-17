const SKELETON_ROWS = 5;

const StudentListSkeleton = () => {
  return (
    <div className="card overflow-hidden" aria-hidden="true">
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-100">
          <thead className="bg-slate-50">
            <tr>
              <th className="px-6 py-3">
                <div className="h-3 w-16 bg-slate-200 rounded" />
              </th>
              <th className="px-6 py-3">
                <div className="h-3 w-20 bg-slate-200 rounded" />
              </th>
              <th className="px-6 py-3">
                <div className="h-3 w-12 bg-slate-200 rounded" />
              </th>
              <th className="px-6 py-3">
                <div className="h-3 w-16 bg-slate-200 rounded" />
              </th>
              <th className="px-6 py-3 text-right">
                <div className="h-3 w-10 bg-slate-200 rounded ml-auto" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {Array.from({ length: SKELETON_ROWS }).map((_, index) => (
              <tr key={index}>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-slate-200 animate-pulse" />
                    <div className="h-4 w-32 bg-slate-200 rounded animate-pulse" />
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 w-48 bg-slate-200 rounded animate-pulse" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 w-8 bg-slate-200 rounded animate-pulse" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-6 w-28 bg-slate-200 rounded-full animate-pulse" />
                </td>
                <td className="px-6 py-4">
                  <div className="h-4 w-24 bg-slate-200 rounded animate-pulse ml-auto" />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ul className="md:hidden divide-y divide-slate-100">
        {Array.from({ length: SKELETON_ROWS }).map((_, index) => (
          <li key={index} className="p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200 animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-40 bg-slate-200 rounded animate-pulse" />
                <div className="h-3 w-48 bg-slate-200 rounded animate-pulse" />
                <div className="h-3 w-32 bg-slate-200 rounded animate-pulse" />
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default StudentListSkeleton;
