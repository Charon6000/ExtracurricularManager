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
                description={`Czy ${name} weźmie udział w dzisiejszych warsztatach o 15:30? Budujemy wielkiego pająka!`}
                actionLabel="Tak, będzie!"
                onAction={() => handleAttendance(true)}
                secondaryActionLabel="Niestety nie"
                onSecondaryAction={() => handleAttendance(false)}
              />

              {/* Ważne info - wariant błękitny */}
              <AlertCard 
                variant="info"
                title="Nowy jadłospis"
                description="W menu na ten tydzień pojawiły się pyszne naleśniki z owocami! Sprawdź szczegóły w zakładce Kuchnia."
                actionLabel="Zobacz menu"
                onAction={() => alert('Przejście do menu!')}
              />
            </div>
    );
}