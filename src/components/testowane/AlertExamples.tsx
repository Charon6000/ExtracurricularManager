import { AlertCard } from "../../pages/shared/AlertCard";

export default function AlertExamples({ name }: { name: string }) {
    const handleAttendance = (willAttend: boolean) => {
        alert(willAttend ? 'Obecność potwierdzona!' : 'Nieobecność zgłoszona.');
    };

    return (
        <div className="flex flex-col gap-6 p-4 max-w-2xl mx-auto">
              <h1 className="text-3xl font-black text-slate-800 ml-2">Dzień dobry! 👋</h1>
              
              {/* Zapytanie o obecność - wariant zielony */}
              <AlertCard 
                variant="attendance"
                title="Zajęcia z robotyki"
                description={`Czy ${name} weźmie udział w dzisiejszych warsztatach o 15:30? `}
                actionLabel="Tak, będzie!"
                onAction={() => handleAttendance(true)}
                secondaryActionLabel="Niestety nie"
                onSecondaryAction={() => handleAttendance(false)}
              />

              {/* Ważne info - wariant błękitny */}
              <AlertCard 
                variant="info"
                title="Zmiana sali"
                description="Dzisiejsze zajęcia odbędą się w sali 101 zamiast 202. Prosimy o punktualność!"
                actionLabel="Rozumiem"
                onAction={() => alert('Wiadomość potwierdzona!')}
              />
            </div>
    );
}