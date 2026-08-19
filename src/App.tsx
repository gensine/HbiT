import { useEffect, useState } from "react"
import { HabitForm } from "./components/HabitForm"
import { HabitList } from "./components/HabitList"
import { Header } from "./components/Header"
import { HabitProvider } from "./context/HabitProvider"
import { addWeeks, eachDayOfInterval, endOfWeek, startOfWeek } from "date-fns"

export default function App() {
  const [weekOffset, setWeekOffset] = useState(0)
  const [activeScreen, setActiveScreen] = useState<'list' | 'add'>('list')

  const week = addWeeks(new Date(), weekOffset)
  const visibleDates = eachDayOfInterval({
    start: startOfWeek(week, { weekStartsOn: 1 }),
    end: endOfWeek(week, { weekStartsOn: 1 }),
  })

  useEffect(() => {
    function handler() {
      console.log(weekOffset)
    }
    document.addEventListener("click", handler)

    return () => {
      document.removeEventListener("click", handler)
    }
  }, [weekOffset])

  return (
    <div className="max-w-2xl mx-auto p-4 flex flex-col gap-4">
      <HabitProvider>
        <div className="flex bg-zinc-800/50 p-1 rounded-xl mb-2">
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              activeScreen === 'list'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/50'
            }`}
            onClick={() => setActiveScreen('list')}
          >
            Daily Habits
          </button>
          <button
            className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${
              activeScreen === 'add'
                ? 'bg-blue-600 text-white shadow-md'
                : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700/50'
            }`}
            onClick={() => setActiveScreen('add')}
          >
            Add Habit
          </button>
        </div>

        {activeScreen === 'list' ? (
          <div className="flex flex-col gap-4">
            <Header
              visibleDates={visibleDates}
              onNext={() => setWeekOffset(o => o + 1)}
              onPrev={() => setWeekOffset(o => o - 1)}
            />
            <HabitList visibleDates={visibleDates} />
          </div>
        ) : (
          <div className="bg-zinc-800/40 p-6 rounded-2xl border border-zinc-700/50 flex flex-col gap-4 mt-4">
            <h2 className="text-xl font-bold text-center mb-2">Create a New Habit</h2>
            <p className="text-sm text-zinc-400 text-center mb-4">
              Enter the name of a new habit you'd like to build.
            </p>
            <HabitForm />
          </div>
        )}
      </HabitProvider>
      <div className="fixed bottom-4 right-4 text-sm text-slate-400 font-mono">
        gensine (vaishnavi mishra)
      </div>
    </div>
  )
}
