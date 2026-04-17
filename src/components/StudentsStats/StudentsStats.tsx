import { motion } from 'framer-motion';
import { BookOpen, Calendar, GraduationCap, type LucideIcon } from 'lucide-react';
import type { Student } from '../../types/student';

interface StudentsStatsProps {
  students: Student[];
}

interface StatCard {
  label: string;
  value: string;
  icon: LucideIcon;
  iconBg: string;
  iconText: string;
}

const StudentsStats = ({ students }: StudentsStatsProps) => {
  const totalStudents = students.length;

  const uniqueCourses = new Set(
    students.map((student) => student.course.trim().toLowerCase()),
  ).size;

  const averageAge =
    students.length > 0
      ? Math.round(
          students.reduce((sum, student) => sum + student.age, 0) /
            students.length,
        )
      : 0;

  const stats: StatCard[] = [
    {
      label: 'Total de alunos',
      value: String(totalStudents),
      icon: GraduationCap,
      iconBg: 'bg-brand-50',
      iconText: 'text-brand-600',
    },
    {
      label: 'Cursos únicos',
      value: String(uniqueCourses),
      icon: BookOpen,
      iconBg: 'bg-purple-50',
      iconText: 'text-purple-600',
    },
    {
      label: 'Idade média',
      value: averageAge > 0 ? `${averageAge} anos` : '—',
      icon: Calendar,
      iconBg: 'bg-emerald-50',
      iconText: 'text-emerald-600',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.25 }}
            className="card p-5 flex items-center gap-4"
          >
            <div
              className={`w-12 h-12 rounded-xl grid place-items-center ${stat.iconBg} ${stat.iconText}`}
            >
              <Icon size={22} />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                {stat.label}
              </p>
              <p className="text-2xl font-bold text-slate-900 mt-0.5">
                {stat.value}
              </p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StudentsStats;
