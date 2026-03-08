import { useNavigate } from 'react-router-dom';
import { AttendanceBar } from '../../components/AttendanceBar';
import { STUDENTS } from './_data';

export default function VolunteerStudents() {
  const navigate = useNavigate();
  return (
    <div className="px-6 py-8 lg:px-20 max-w-[1440px] mx-auto flex flex-col gap-6">
      <h1 className="text-3xl font-black">Moi uczniowie</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {STUDENTS.map(s => (
          <div key={s.id} onClick={() => navigate(`/volunteer/students/${s.id}`)}
            className="bg-white rounded-2xl border border-slate-200 p-5 cursor-pointer hover:border-[#13ec37] hover:shadow-md transition-all group">
            <div className="flex items-center gap-3 mb-4">
              <div className="size-12 rounded-full bg-[#13ec37]/20 flex items-center justify-center font-bold text-[#102213] text-lg">{s.initials}</div>
              <div>
                <p className="font-bold group-hover:text-[#102213]">{s.name}</p>
                <p className="text-sm text-slate-500">{s.grade} • {s.subject}</p>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400 font-medium">Frekwencja</span>
              </div>
              <AttendanceBar value={s.attendance} showLabel />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
