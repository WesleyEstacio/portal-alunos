import { colorFromString } from '../../utils/colorFromString';

interface CourseBadgeProps {
  course: string;
}

const CourseBadge = ({ course }: CourseBadgeProps) => {
  const color = colorFromString(course);

  return (
    <span
      title={course}
      className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${color.bg} ${color.text} ${color.border}`}
    >
      <span className="truncate">{course}</span>
    </span>
  );
};

export default CourseBadge;
