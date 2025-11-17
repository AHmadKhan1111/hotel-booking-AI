import React, { useState, useMemo, useEffect, useRef } from 'react';
import { ChevronLeftIcon, ChevronRightIcon } from './icons/Icons';

interface CalendarProps {
  checkIn: string;
  checkOut: string;
  onDateSelect: (date: Date) => void;
  selectionHint: string;
}

// Helper to check if two dates are the same day, ignoring time
const isSameDay = (a: Date, b: Date) => {
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
};

const Calendar: React.FC<CalendarProps> = ({ checkIn, checkOut, onDateSelect, selectionHint }) => {
    const getInitialDate = () => {
        const date = checkIn ? new Date(checkIn.replace(/-/g, '\/')) : new Date();
        date.setHours(0,0,0,0);
        return date;
    }

    const [displayDate, setDisplayDate] = useState(getInitialDate());
    const [focusedDate, setFocusedDate] = useState(getInitialDate());
    const gridRef = useRef<HTMLDivElement>(null);
    const headerId = useMemo(() => `calendar-header-${Math.random().toString(36).substr(2, 9)}`, []);

    useEffect(() => {
        const focusableDay = gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]');
        focusableDay?.focus();
    }, [focusedDate]);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const parseDate = (dateStr: string | null | undefined): Date | null => {
        if (!dateStr) return null;
        const [year, month, day] = dateStr.split('-').map(Number);
        return new Date(year, month - 1, day);
    };

    const checkInDate = useMemo(() => parseDate(checkIn), [checkIn]);
    const checkOutDate = useMemo(() => parseDate(checkOut), [checkOut]);

    const daysInMonth = useMemo(() => {
        const year = displayDate.getFullYear();
        const month = displayDate.getMonth();
        const date = new Date(year, month, 1);
        const days = [];
        while (date.getMonth() === month) {
            days.push(new Date(date));
            date.setDate(date.getDate() + 1);
        }
        return days;
    }, [displayDate]);

    const firstDayOfMonth = useMemo(() => {
        return new Date(displayDate.getFullYear(), displayDate.getMonth(), 1).getDay();
    }, [displayDate]);

    const handleMonthChange = (offset: number) => {
        const newDisplayDate = new Date(displayDate.getFullYear(), displayDate.getMonth() + offset, 1);
        const newFocusedDate = new Date(focusedDate.getFullYear(), focusedDate.getMonth() + offset, focusedDate.getDate());
        
        // Adjust if day doesn't exist in new month (e.g., Jan 31 -> Feb)
        const daysInNewMonth = new Date(newFocusedDate.getFullYear(), newFocusedDate.getMonth() + 1, 0).getDate();
        if (newFocusedDate.getDate() > daysInNewMonth) {
            newFocusedDate.setDate(daysInNewMonth);
        }

        setDisplayDate(newDisplayDate);
        setFocusedDate(newFocusedDate);
    };
    
    const handleKeyDown = (e: React.KeyboardEvent) => {
        let newFocusedDate = new Date(focusedDate);
        let keyHandled = false;

        switch (e.key) {
            case 'ArrowRight':
                newFocusedDate.setDate(newFocusedDate.getDate() + 1);
                keyHandled = true;
                break;
            case 'ArrowLeft':
                newFocusedDate.setDate(newFocusedDate.getDate() - 1);
                keyHandled = true;
                break;
            case 'ArrowUp':
                newFocusedDate.setDate(newFocusedDate.getDate() - 7);
                keyHandled = true;
                break;
            case 'ArrowDown':
                newFocusedDate.setDate(newFocusedDate.getDate() + 7);
                keyHandled = true;
                break;
            case 'PageUp':
                 e.preventDefault();
                 handleMonthChange(-1);
                 break;
            case 'PageDown':
                e.preventDefault();
                handleMonthChange(1);
                break;
            case 'Home':
                e.preventDefault();
                newFocusedDate.setDate(newFocusedDate.getDate() - newFocusedDate.getDay());
                keyHandled = true;
                break;
            case 'End':
                e.preventDefault();
                newFocusedDate.setDate(newFocusedDate.getDate() + (6 - newFocusedDate.getDay()));
                keyHandled = true;
                break;
            case 'Enter':
            case ' ':
                e.preventDefault();
                const target = e.target as HTMLElement;
                if(target.getAttribute('aria-disabled') !== 'true') {
                  onDateSelect(focusedDate);
                }
                return; // Don't run the keyHandled logic
        }

        if (keyHandled) {
            e.preventDefault();
            if (newFocusedDate.getMonth() !== displayDate.getMonth() || newFocusedDate.getFullYear() !== displayDate.getFullYear()) {
                setDisplayDate(newFocusedDate);
            }
            setFocusedDate(newFocusedDate);
        }
    };

    const weekDays = [
        { short: 'Su', long: 'Sunday' }, { short: 'Mo', long: 'Monday' },
        { short: 'Tu', long: 'Tuesday' }, { short: 'We', long: 'Wednesday' },
        { short: 'Th', long: 'Thursday' }, { short: 'Fr', long: 'Friday' },
        { short: 'Sa', long: 'Saturday' },
    ];

    const calendarGrid = useMemo(() => {
        const grid: (Date | null)[] = Array.from({ length: firstDayOfMonth }, () => null).concat(daysInMonth);
        const weeks: (Date | null)[][] = [];
        while (grid.length > 0) {
            weeks.push(grid.splice(0, 7));
        }
        return weeks;
    }, [daysInMonth, firstDayOfMonth]);

    return (
        <div className="bg-white p-4 rounded-lg shadow-lg border">
            <div className="flex items-center justify-between mb-3">
                <button aria-label="Previous month" onClick={() => handleMonthChange(-1)} className="p-1 rounded-full hover:bg-gray-100">
                    <ChevronLeftIcon className="w-5 h-5 text-gray-600" />
                </button>
                <div id={headerId} className="text-sm font-semibold text-gray-800" aria-live="polite" aria-atomic="true">
                    {displayDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </div>
                <button aria-label="Next month" onClick={() => handleMonthChange(1)} className="p-1 rounded-full hover:bg-gray-100">
                    <ChevronRightIcon className="w-5 h-5 text-gray-600" />
                </button>
            </div>

            <div className="text-center text-teal-600 text-xs font-semibold mb-3 h-4" aria-live="polite">
                {selectionHint}
            </div>

            <div ref={gridRef} role="grid" aria-labelledby={headerId} onKeyDown={handleKeyDown}>
                <div role="row" className="grid grid-cols-7 gap-1 text-center">
                    {weekDays.map(day => (
                        <div key={day.short} role="columnheader" aria-label={day.long} className="text-xs font-bold text-gray-500">{day.short}</div>
                    ))}
                </div>
                {calendarGrid.map((week, weekIndex) => (
                     <div key={weekIndex} role="row" className="grid grid-cols-7 gap-1 text-center">
                        {week.map((day, dayIndex) => {
                            if (!day) return <div key={`empty-${weekIndex}-${dayIndex}`} role="gridcell" />;

                            const isPast = day < today;
                            const isBeforeCheckIn = checkInDate && selectionHint.includes('out') && day <= checkInDate;
                            const isDisabled = isPast || isBeforeCheckIn;

                            const isSelectedStart = checkInDate && isSameDay(day, checkInDate);
                            const isSelectedEnd = checkOutDate && isSameDay(day, checkOutDate);
                            const isInRange = checkInDate && checkOutDate && day > checkInDate && day < checkOutDate;
                            const isFocused = isSameDay(day, focusedDate);

                            let classes = 'w-9 h-9 flex items-center justify-center text-sm rounded-full transition-colors';
                            
                            if (isDisabled) {
                                classes += ' text-gray-300 cursor-not-allowed';
                            } else {
                                classes += ' hover:bg-teal-100';
                                if (isSelectedStart || isSelectedEnd) {
                                    classes += ' bg-teal-600 text-white font-bold';
                                } else if (isInRange) {
                                    classes += ' bg-teal-100 text-teal-800';
                                } else {
                                    classes += ' text-gray-700';
                                }
                            }
                            if(isFocused && !isDisabled){
                                classes += ' ring-2 ring-teal-500 ring-offset-1';
                            }

                            return (
                                <div key={day.toISOString()} role="gridcell" className="flex items-center justify-center">
                                    <button
                                        tabIndex={isFocused ? 0 : -1}
                                        aria-disabled={isDisabled}
                                        aria-selected={isSelectedStart || isSelectedEnd || isInRange}
                                        aria-label={day.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                        className={classes}
                                        onClick={() => !isDisabled && onDateSelect(day)}
                                    >
                                        {day.getDate()}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Calendar;