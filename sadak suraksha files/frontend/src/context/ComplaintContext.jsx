import React, { createContext, useState, useContext } from 'react';

const ComplaintContext = createContext();

export const ComplaintProvider = ({ children }) => {
    const [complaints, setComplaints] = useState([
        { id: 1, severity: 'High', status: 'Pending', description: 'Deep 4ft crater forming on median axis of NH-48. Extreme risk of suspension damage.', date: '2026-03-24', reporter: 'Priya Sharma', contact: '+91 9876543210', latitude: 28.6139, longitude: 77.2090, imageUrl: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=800', assigned: "Pending Dispatch Sequence (NDMC)", est: "TBD", statusStep: 1, area: "NH-48 Corridor" },
        { id: 2, severity: 'Medium', status: 'In Progress', description: 'Subsidence near stormwater drain lid, Phase 5 lane. Requires barricading.', date: '2026-03-23', reporter: 'Anil Desai', contact: '+91 8765432109', latitude: 28.5355, longitude: 77.3910, imageUrl: 'https://images.unsplash.com/photo-1584464457692-bb829705a666?auto=format&fit=crop&q=80&w=800', assigned: "Asst Eng. Sneha Patil & Local Contractor", est: "2026-03-26", statusStep: 3, area: "Phase 5 Lane, DBG Rd" },
        { id: 3, severity: 'Low', status: 'Fixed', description: 'Minor pavement abrasion correctly treated with Mastic asphalt batch by internal crew.', date: '2026-03-20', reporter: 'Rohan Gupta', contact: '+91 7654321098', latitude: 28.6448, longitude: 77.2167, imageUrl: 'https://images.unsplash.com/photo-1584464491033-0e86b4685790?auto=format&fit=crop&q=80&w=800', assigned: "Executive Eng. Rajiv Sharma (NHAI)", est: "Completed", statusStep: 5, area: "Connaught Place" },
        { id: 4, severity: 'High', status: 'In Progress', description: 'Waterlogged section completely swallowing vehicular tires. Immediate pumping required.', date: '2026-03-24', reporter: 'Kavita Singh', contact: '+91 9123456780', latitude: 28.5562, longitude: 77.1000, imageUrl: 'https://images.unsplash.com/photo-1541888034505-180e03df0b37?auto=format&fit=crop&q=80&w=800', assigned: "Rapid Response Unit", est: "2026-03-25", statusStep: 3, area: "Sector 29, Gurugram" }
    ]);

    const initialNotifications = complaints.map(c => ({
        id: c.id + 1000,
        title: c.status === 'Pending' ? 'Critical Intake' : 'Status Override',
        time: c.date,
        color: c.severity === 'High' && c.status === 'Pending' ? 'red-500' : (c.status === 'Fixed' ? 'brand-500' : 'blue-500'),
        msg: c.status === 'Pending' 
            ? `New log SS-${String(c.id).padStart(4, '0')} flagged. Severity: ${c.severity}.` 
            : `Authority reassigned SS-${String(c.id).padStart(4, '0')} status to [${c.status}].`
    }));

    const [notifications, setNotifications] = useState([
        { id: 991, title: 'AI Sync Active', time: 'System Boot', color: 'brand-500', msg: 'Core routing and global log sync fully operational.' },
        ...initialNotifications
    ]);

    const clearNotifications = () => setNotifications([]);

    const addComplaint = (complaintData) => {
        const newComplaint = {
            id: complaints.length + 1,
            ...complaintData,
            status: 'Pending',
            date: new Date().toISOString().split('T')[0],
            assigned: "Awaiting Automatic AI Dispatch",
            est: "Assessment Required",
            statusStep: 1, // Logged
            area: `Geo-Tag Grid: ${Math.floor(complaintData.latitude * 100) / 100}°N`
        };
        setComplaints([newComplaint, ...complaints]); // Add to top
        
        // Spawn Real-time Notification
        setNotifications(prev => [{
            id: Date.now(),
            title: 'Critical Intake',
            time: 'Just Now',
            color: complaintData.severity === 'High' ? 'red-500' : 'orange-400',
            msg: `New log SS-${String(newComplaint.id).padStart(4, '0')} flagged. Severity: ${complaintData.severity}.`
        }, ...prev]);
    };

    const updateStatus = (id, newStatus) => {
        setComplaints(complaints.map(c => {
            if (c.id === id) {
                let step = c.statusStep;
                if (newStatus === 'In Progress') step = 3;
                if (newStatus === 'Fixed') step = 5;
                if (newStatus === 'Pending') step = 1;
                return { ...c, status: newStatus, statusStep: step };
            }
            return c;
        }));

        setNotifications(prev => [{
            id: Date.now(),
            title: 'Status Override',
            time: 'Just Now',
            color: 'blue-500',
            msg: `Authority forcibly reassigned SS-${String(id).padStart(4, '0')} status to [${newStatus}].`
        }, ...prev]);
    };

    return (
        <ComplaintContext.Provider value={{ complaints, addComplaint, updateStatus, notifications, clearNotifications }}>
            {children}
        </ComplaintContext.Provider>
    );
};

export const useComplaints = () => useContext(ComplaintContext);
