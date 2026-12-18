export default function SkillBar({ name = "", level = 0 }) {
  return (
    <div>
      <div>{name}</div>
      <div>{level}%</div>
    </div>
  );
}
