import React, { useState, useEffect } from 'react';
import { 
  Calendar, Clock, User, Users, AlertCircle, CheckCircle, X, Bell, 
  Plus, ChevronRight, ChevronLeft, Phone, LogOut, Settings, Home,
  UserPlus, Trash2, Edit, Check, AlertTriangle, Zap, Building
} from 'lucide-react';

// ============================================================================
// INITIAL DATA
// ============================================================================

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const TIME_SLOTS = ['6:00 AM', '7:00 AM', '8:00 AM', '9:00 AM', '10:00 AM', '5:00 PM', '6:00 PM', '7:00 PM', '8:00 PM'];

const initialTrainers = [
  { 
    id: 1, 
    name: 'Chris', 
    phone: '555-0101', 
    color: '#3B82F6', // Blue
    workingHours: ['Monday-6:00 AM', 'Monday-7:00 AM', 'Monday-8:00 AM', 'Tuesday-6:00 AM', 'Tuesday-7:00 AM', 'Wednesday-6:00 AM', 'Wednesday-7:00 AM', 'Thursday-6:00 AM', 'Thursday-7:00 AM', 'Friday-6:00 AM', 'Friday-7:00 AM'],
    coveragePreference: 'eager'
  },
  { 
    id: 2, 
    name: 'John', 
    phone: '555-0102', 
    color: '#22C55E', // Green
    workingHours: ['Monday-7:00 AM', 'Monday-8:00 AM', 'Tuesday-7:00 AM', 'Tuesday-8:00 AM', 'Wednesday-7:00 AM', 'Wednesday-8:00 AM', 'Thursday-7:00 AM', 'Thursday-8:00 AM', 'Friday-7:00 AM', 'Friday-8:00 AM', 'Saturday-9:00 AM', 'Saturday-10:00 AM'],
    coveragePreference: 'willing'
  },
  { 
    id: 3, 
    name: 'Victoria', 
    phone: '555-0103', 
    color: '#A855F7', // Purple
    workingHours: ['Monday-5:00 PM', 'Monday-6:00 PM', 'Monday-7:00 PM', 'Tuesday-5:00 PM', 'Tuesday-6:00 PM', 'Wednesday-5:00 PM', 'Wednesday-6:00 PM', 'Thursday-5:00 PM', 'Thursday-6:00 PM', 'Thursday-7:00 PM', 'Friday-5:00 PM', 'Friday-6:00 PM'],
    coveragePreference: 'eager'
  },
  { 
    id: 4, 
    name: 'Ashlyn', 
    phone: '555-0104', 
    color: '#F97316', // Orange
    workingHours: ['Monday-6:00 AM', 'Monday-7:00 AM', 'Tuesday-6:00 AM', 'Tuesday-7:00 AM', 'Tuesday-5:00 PM', 'Tuesday-6:00 PM', 'Wednesday-6:00 AM', 'Thursday-6:00 AM', 'Thursday-5:00 PM', 'Friday-6:00 AM', 'Saturday-8:00 AM', 'Saturday-9:00 AM'],
    coveragePreference: 'willing'
  },
];

const initialClients = [
  // Chris's clients
  { id: 1, name: 'Marcus Chen', phone: '555-1001', trainerId: 1, recurringSchedule: ['Monday-7:00 AM', 'Thursday-7:00 AM'], backupAvailability: ['Tuesday-7:00 AM', 'Wednesday-7:00 AM'], lastSession: '2026-01-16' },
  { id: 2, name: 'David Park', phone: '555-1002', trainerId: 1, recurringSchedule: ['Monday-8:00 AM', 'Friday-8:00 AM'], backupAvailability: ['Wednesday-8:00 AM', 'Tuesday-6:00 AM'], lastSession: '2026-01-17' },
  { id: 3, name: 'Emma Wilson', phone: '555-1003', trainerId: 1, recurringSchedule: ['Tuesday-6:00 AM', 'Thursday-6:00 AM'], backupAvailability: ['Monday-6:00 AM', 'Friday-6:00 AM', 'Monday-7:00 AM'], lastSession: '2026-01-16' },
  
  // John's clients
  { id: 4, name: 'James Miller', phone: '555-1004', trainerId: 2, recurringSchedule: ['Monday-7:00 AM', 'Wednesday-7:00 AM'], backupAvailability: ['Tuesday-7:00 AM', 'Friday-7:00 AM'], lastSession: '2026-01-15' },
  { id: 5, name: 'Olivia Brown', phone: '555-1005', trainerId: 2, recurringSchedule: ['Tuesday-8:00 AM', 'Thursday-8:00 AM'], backupAvailability: ['Monday-8:00 AM', 'Wednesday-8:00 AM'], lastSession: '2026-01-16' },
  { id: 6, name: 'Ryan Garcia', phone: '555-1006', trainerId: 2, recurringSchedule: ['Saturday-9:00 AM'], backupAvailability: ['Saturday-10:00 AM', 'Friday-8:00 AM'], lastSession: '2026-01-18' },
  
  // Victoria's clients
  { id: 7, name: 'Amy Thompson', phone: '555-1007', trainerId: 3, recurringSchedule: ['Monday-5:00 PM', 'Wednesday-5:00 PM'], backupAvailability: ['Tuesday-5:00 PM', 'Thursday-5:00 PM'], lastSession: '2026-01-15' },
  { id: 8, name: 'Brian Lee', phone: '555-1008', trainerId: 3, recurringSchedule: ['Monday-6:00 PM', 'Thursday-6:00 PM'], backupAvailability: ['Wednesday-6:00 PM', 'Tuesday-6:00 PM'], lastSession: '2026-01-16' },
  { id: 9, name: 'Nicole Adams', phone: '555-1009', trainerId: 3, recurringSchedule: ['Tuesday-5:00 PM', 'Friday-5:00 PM'], backupAvailability: ['Monday-5:00 PM', 'Thursday-5:00 PM'], lastSession: '2026-01-17' },
  
  // Ashlyn's clients
  { id: 10, name: 'Kevin Wright', phone: '555-1010', trainerId: 4, recurringSchedule: ['Monday-6:00 AM', 'Wednesday-6:00 AM'], backupAvailability: ['Friday-6:00 AM', 'Tuesday-6:00 AM'], lastSession: '2026-01-15' },
  { id: 11, name: 'Rachel Kim', phone: '555-1011', trainerId: 4, recurringSchedule: ['Tuesday-7:00 AM', 'Thursday-6:00 AM'], backupAvailability: ['Wednesday-6:00 AM', 'Saturday-8:00 AM'], lastSession: '2026-01-16' },
  { id: 12, name: 'Tom Jackson', phone: '555-1012', trainerId: 4, recurringSchedule: ['Tuesday-5:00 PM', 'Saturday-9:00 AM'], backupAvailability: ['Thursday-5:00 PM', 'Friday-6:00 AM'], lastSession: '2026-01-18' },
];

// Generate initial sessions for the week
const generateWeekSessions = (clients) => {
  const sessions = [];
  let sessionId = 1;
  
  clients.forEach(client => {
    client.recurringSchedule.forEach(slot => {
      sessions.push({
        id: sessionId++,
        clientId: client.id,
        trainerId: client.trainerId,
        dayTime: slot,
        status: 'scheduled',
        coveringTrainerId: null,
        cancellationType: null,
      });
    });
  });
  
  return sessions;
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

export default function SpotMeApp() {
  // Core data state
  const [trainers, setTrainers] = useState(initialTrainers);
  const [clients, setClients] = useState(initialClients);
  const [sessions, setSessions] = useState(() => generateWeekSessions(initialClients));
  const [coverageRequests, setCoverageRequests] = useState([]);
  const [slotOffers, setSlotOffers] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [cancellations, setCancellations] = useState([]);
  
  // UI state
  const [currentView, setCurrentView] = useState('admin');
  const [currentUserId, setCurrentUserId] = useState(null);
  const [showModal, setShowModal] = useState(null);
  const [modalData, setModalData] = useState(null);
  
  // Helper functions
  const getTrainer = (id) => trainers.find(t => t.id === id);
  const getClient = (id) => clients.find(c => c.id === id);
  const getTrainerClients = (trainerId) => clients.filter(c => c.trainerId === trainerId);
  const getTrainerSessions = (trainerId) => sessions.filter(s => s.trainerId === trainerId);
  const getClientSessions = (clientId) => sessions.filter(s => s.clientId === clientId);
  
  // Check if a dayTime (e.g. "Monday-6:00 AM") has passed
  const hasDayTimePassed = (dayTime) => {
    const dayOrder = { 'Monday': 1, 'Tuesday': 2, 'Wednesday': 3, 'Thursday': 4, 'Friday': 5, 'Saturday': 6, 'Sunday': 0 };
    const [dayName] = dayTime.split('-');
    
    const now = new Date();
    const currentDayIndex = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
    const targetDayIndex = dayOrder[dayName];
    
    // Only hide if the day has passed (not same day)
    return targetDayIndex < currentDayIndex;
  };
  
  // Filter coverage requests to only show upcoming ones
  const upcomingCoverageRequests = coverageRequests.filter(r => !hasDayTimePassed(r.dayTime));
  
  const addNotification = (message, type = 'info') => {
    const notif = { id: Date.now(), message, type, timestamp: new Date().toLocaleTimeString() };
    setNotifications(prev => [notif, ...prev].slice(0, 20));
  };
  
  // ============================================================================
  // CORE ACTIONS
  // ============================================================================
  
  // Add new client
  const addClient = (trainerId, clientData) => {
    const newClient = {
      id: Date.now(),
      ...clientData,
      trainerId,
      backupAvailability: clientData.backupAvailability || [],
      lastSession: new Date().toISOString().split('T')[0],
    };
    setClients(prev => [...prev, newClient]);
    
    // Generate sessions for new client
    const newSessions = clientData.recurringSchedule.map((slot, idx) => ({
      id: Date.now() + idx + 1,
      clientId: newClient.id,
      trainerId,
      dayTime: slot,
      status: 'scheduled',
      coveringTrainerId: null,
      cancellationType: null,
    }));
    setSessions(prev => [...prev, ...newSessions]);
    
    addNotification(`${clientData.name} added to roster`, 'success');
  };
  
  // Cancel session (by client or trainer)
  const cancelSession = (sessionId, cancellationType, isMedical = false) => {
    const session = sessions.find(s => s.id === sessionId);
    if (!session) return { backupMatch: null };
    
    const client = getClient(session.clientId);
    const trainer = getTrainer(session.trainerId);
    
    // Update session status
    setSessions(prev => prev.map(s => 
      s.id === sessionId 
        ? { ...s, status: 'cancelled', cancellationType: isMedical ? 'medical' : cancellationType }
        : s
    ));
    
    addNotification(
      `${client.name} cancelled ${session.dayTime} (${isMedical ? 'medical' : cancellationType})`,
      cancellationType === 'late' && !isMedical ? 'warning' : 'info'
    );
    
    // Search for backup match from SAME trainer's clients
    const trainerClients = getTrainerClients(session.trainerId);
    const matches = trainerClients.filter(c => 
      c.id !== session.clientId && 
      c.backupAvailability.includes(session.dayTime)
    );
    
    // Create cancellation record
    const cancellationId = Date.now();
    const cancellation = {
      id: cancellationId,
      sessionId,
      dayTime: session.dayTime,
      clientId: session.clientId,
      trainerId: session.trainerId,
      cancellationType: isMedical ? 'medical' : cancellationType,
      backupStatus: matches.length > 0 ? 'pending' : 'no-match',
      backupOfferedTo: matches.map(m => m.id), // All clients with backup
      backupFilledBy: null,
      matchCount: matches.length,
    };
    setCancellations(prev => [...prev, cancellation]);
    
    if (matches.length > 0) {
      // Create offers for ALL matching clients at once
      const offers = matches.map(matchClient => ({
        id: `${cancellationId}-${matchClient.id}`,
        sessionId,
        cancellationId,
        dayTime: session.dayTime,
        trainerId: session.trainerId,
        clientId: matchClient.id,
        status: 'pending',
        expiresAt: Date.now() + (2 * 60 * 60 * 1000),
      }));
      setSlotOffers(prev => [...prev, ...offers]);
      addNotification(`Backup requests sent to ${matches.length} client(s) for ${session.dayTime}`, 'success');
      return { backupMatch: matches.length };
    } else {
      addNotification(`No backup clients available for ${session.dayTime}`, 'info');
      return { backupMatch: null };
    }
  };
  
  // Accept slot offer
  const acceptSlotOffer = (offerId) => {
    const offer = slotOffers.find(o => o.id === offerId);
    if (!offer) return;
    
    const client = getClient(offer.clientId);
    const trainer = getTrainer(offer.trainerId);
    
    // Create new session
    const newSession = {
      id: Date.now(),
      clientId: offer.clientId,
      trainerId: offer.trainerId,
      dayTime: offer.dayTime,
      status: 'scheduled',
      coveringTrainerId: null,
      cancellationType: null,
    };
    setSessions(prev => [...prev, newSession]);
    
    // Update client's last session
    setClients(prev => prev.map(c => 
      c.id === offer.clientId 
        ? { ...c, lastSession: new Date().toISOString().split('T')[0] }
        : c
    ));
    
    // Update cancellation record to show filled
    setCancellations(prev => prev.map(c => 
      c.id === offer.cancellationId
        ? { ...c, backupStatus: 'filled', backupFilledBy: offer.clientId }
        : c
    ));
    
    // Remove ALL offers for this cancellation (first to accept wins)
    setSlotOffers(prev => prev.filter(o => o.cancellationId !== offer.cancellationId));
    
    addNotification(`${client.name} booked ${offer.dayTime} with ${trainer.name}`, 'success');
  };
  
  // Decline slot offer
  const declineSlotOffer = (offerId) => {
    const offer = slotOffers.find(o => o.id === offerId);
    if (!offer) return;
    
    const currentClient = getClient(offer.clientId);
    
    // Remove this client's offer
    const remainingOffers = slotOffers.filter(o => 
      o.id !== offerId && o.cancellationId === offer.cancellationId
    );
    
    setSlotOffers(prev => prev.filter(o => o.id !== offerId));
    
    if (remainingOffers.length === 0) {
      // All clients have declined
      setCancellations(prev => prev.map(c => 
        c.id === offer.cancellationId
          ? { ...c, backupStatus: 'all-declined' }
          : c
      ));
      addNotification(`All backup clients declined. Slot stays empty.`, 'warning');
    } else {
      addNotification(`${currentClient.name} declined. ${remainingOffers.length} offer(s) still pending.`, 'info');
    }
  };
  
  // Trainer requests time off
  const requestTimeOff = (trainerId, dates, isEmergency = false) => {
    const trainer = getTrainer(trainerId);
    const affectedSessions = sessions.filter(s => 
      s.trainerId === trainerId && 
      dates.some(d => s.dayTime.startsWith(d)) &&
      s.status === 'scheduled'
    );
    
    if (affectedSessions.length === 0) {
      addNotification(`No sessions affected`, 'info');
      return;
    }
    
    // Mark sessions as needs-coverage
    setSessions(prev => prev.map(s => 
      affectedSessions.some(as => as.id === s.id)
        ? { ...s, status: 'needs-coverage' }
        : s
    ));
    
    // Find eligible trainers for each session
    const newRequests = [];
    affectedSessions.forEach(session => {
      const eligibleTrainers = trainers.filter(t => {
        if (t.id === trainerId) return false;
        if (!t.workingHours.includes(session.dayTime)) return false;
        if (t.coveragePreference === 'none') return false;
        // Check if trainer already has a session at this time
        const hasConflict = sessions.some(s => 
          s.trainerId === t.id && 
          s.dayTime === session.dayTime && 
          s.status === 'scheduled'
        );
        return !hasConflict;
      });
      
      // Always create request, even if no eligible trainers
      const request = {
        id: Date.now() + Math.random(),
        sessionId: session.id,
        originalTrainerId: trainerId,
        dayTime: session.dayTime,
        clientId: session.clientId,
        eligibleTrainerIds: eligibleTrainers.map(t => t.id),
        allowedTrainerIds: eligibleTrainers.map(t => t.id), // Default: all eligible
        status: 'pending',
        isEmergency,
        claimedBy: null,
      };
      newRequests.push(request);
    });
    
    setCoverageRequests(prev => [...prev, ...newRequests]);
    
    addNotification(
      `${trainer.name} ${isEmergency ? 'called out' : 'requested off'}. ${affectedSessions.length} session(s) need coverage.`,
      isEmergency ? 'warning' : 'info'
    );
  };
  
  // Enhanced trainer requests time off with per-session trainer assignment
  const requestTimeOffEnhanced = (trainerId, requestData, isEmergency = false) => {
    const trainer = getTrainer(trainerId);
    
    if (requestData.length === 0) {
      addNotification(`No sessions selected`, 'info');
      return;
    }
    
    // Mark sessions as needs-coverage
    const sessionIds = requestData.map(r => r.sessionId);
    setSessions(prev => prev.map(s => 
      sessionIds.includes(s.id)
        ? { ...s, status: 'needs-coverage' }
        : s
    ));
    
    // Create coverage requests with user-specified allowed trainers
    const newRequests = requestData.map(data => ({
      id: Date.now() + Math.random() + data.sessionId,
      sessionId: data.sessionId,
      originalTrainerId: trainerId,
      dayTime: data.dayTime,
      date: data.date,
      clientId: data.clientId,
      allowedTrainerIds: data.allowedTrainerIds,
      status: 'pending',
      isEmergency,
      claimedBy: null,
    }));
    
    setCoverageRequests(prev => [...prev, ...newRequests]);
    
    addNotification(
      `${trainer.name} ${isEmergency ? 'called out' : 'requested off'}. ${requestData.length} session(s) need coverage.`,
      isEmergency ? 'warning' : 'info'
    );
  };
  
  // Accept coverage
  const acceptCoverage = (requestId, trainerId) => {
    const request = coverageRequests.find(r => r.id === requestId);
    if (!request || request.status !== 'pending') return;
    
    const trainer = getTrainer(trainerId);
    const client = getClient(request.clientId);
    const originalTrainer = getTrainer(request.originalTrainerId);
    
    // Update session
    setSessions(prev => prev.map(s => 
      s.id === request.sessionId
        ? { ...s, status: 'covered', coveringTrainerId: trainerId }
        : s
    ));
    
    // Update request
    setCoverageRequests(prev => prev.map(r => 
      r.id === requestId
        ? { ...r, status: 'claimed', claimedBy: trainerId }
        : r
    ));
    
    addNotification(
      `${trainer.name} is covering ${client.name}'s session (${request.dayTime})`,
      'success'
    );
  };
  
  // Cancel time off
  const cancelTimeOff = (trainerId, day) => {
    const trainer = getTrainer(trainerId);
    
    const affectedSessions = sessions.filter(s => 
      s.trainerId === trainerId && 
      s.dayTime.startsWith(day) &&
      (s.status === 'needs-coverage' || s.status === 'covered')
    );
    
    // Revert sessions
    setSessions(prev => prev.map(s => 
      affectedSessions.some(as => as.id === s.id)
        ? { ...s, status: 'scheduled', coveringTrainerId: null }
        : s
    ));
    
    // Remove coverage requests
    setCoverageRequests(prev => prev.filter(r => 
      !(r.originalTrainerId === trainerId && r.dayTime.startsWith(day))
    ));
    
    addNotification(`${trainer.name} is back available for ${day}`, 'success');
  };
  
  // Update backup availability
  const updateBackupAvailability = (clientId, availability) => {
    setClients(prev => prev.map(c => 
      c.id === clientId ? { ...c, backupAvailability: availability } : c
    ));
    addNotification('Backup availability updated', 'success');
  };
  
  // Add manual session
  const addManualSession = (trainerId, clientId, dayTime) => {
    const trainer = getTrainer(trainerId);
    const client = getClient(clientId);
    
    const newSession = {
      id: `s${Date.now()}`,
      trainerId,
      clientId,
      dayTime,
      status: 'scheduled',
      isManual: true  // Flag to indicate this was manually added
    };
    
    setSessions(prev => [...prev, newSession]);
    addNotification(`Session added: ${client.name} on ${dayTime}`, 'success');
  };

  // ============================================================================
  // RENDER - ADMIN VIEW
  // ============================================================================
  
  const renderAdminView = () => {
    return (
      <div className="admin-view">
        <div className="admin-header">
          <h1>Boston Barbell</h1>
          <p>Week of January 20-25, 2026</p>
        </div>
        
        {/* Trainers - Full Width */}
        <div className="admin-section full-width">
          <h2>Trainers</h2>
          <div className="trainer-cards-row">
            {trainers.map(trainer => {
              const trainerSessions = getTrainerSessions(trainer.id).filter(s => s.status === 'scheduled' || s.status === 'covered');
              const trainerClients = getTrainerClients(trainer.id);
              return (
                <div 
                  key={trainer.id} 
                  className="trainer-card clickable" 
                  style={{ borderLeftColor: '#64748b' }}
                  onClick={() => { setCurrentView('trainer'); setCurrentUserId(trainer.id); }}
                >
                  <div className="trainer-card-header">
                    <div className="trainer-avatar" style={{ background: '#ef4444' }}>
                      {trainer.name[0]}
                    </div>
                    <div>
                      <h3>{trainer.name}</h3>
                      <span className="trainer-phone">{trainer.phone}</span>
                    </div>
                  </div>
                  <div className="trainer-card-stats">
                    <div><strong>{trainerClients.length}</strong> clients</div>
                    <div><strong>{trainerSessions.length}</strong> sessions</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
        {/* Coverage Requests & Cancellations - Side by Side */}
        <div className="admin-grid-equal">
          <div className="admin-section-scroll">
            <h2>Trainer Coverage Requests</h2>
            <div className="section-scroll-content">
              {upcomingCoverageRequests.length === 0 ? (
                <div className="empty-state">
                  <CheckCircle size={32} />
                  <p>No trainer coverage requests</p>
                </div>
              ) : (
                <div className="coverage-list">
                  {upcomingCoverageRequests.map(request => {
                    const originalTrainer = getTrainer(request.originalTrainerId);
                    const coveringTrainer = request.claimedBy ? getTrainer(request.claimedBy) : null;
                    const isCovered = request.status === 'claimed';
                    const [day, time] = request.dayTime.split('-');
                    
                    return (
                      <div key={request.id} className={`coverage-item ${request.isEmergency ? 'emergency' : ''} ${isCovered ? 'covered' : ''}`}>
                        <div className="coverage-item-left">
                          <div className="coverage-trainer-avatar" style={{ background: '#ef4444' }}>
                            {originalTrainer?.name?.[0]}
                          </div>
                          <div className="coverage-item-info">
                            <div className="coverage-trainer-name" style={{ color: '#ef4444' }}>
                              {originalTrainer?.name}
                            </div>
                            <div className="coverage-datetime">
                              {request.isEmergency && <AlertTriangle size={12} className="emergency-icon" />}
                              <span className="coverage-day">{day}</span>
                              <span className="coverage-time">{time}</span>
                            </div>
                          </div>
                        </div>
                        <div className="coverage-item-right">
                          {isCovered ? (
                            <div className="coverage-filled-badge">
                              <span style={{ color: '#ef4444' }}>{coveringTrainer?.name}</span> ✓
                            </div>
                          ) : (
                            <div className="coverage-needs-badge">Needs Coverage</div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
          
          <div className="admin-section-scroll">
            <h2>Client Cancellations</h2>
            <div className="section-scroll-content">
              {cancellations.length === 0 ? (
                <div className="empty-state">
                  <CheckCircle size={32} />
                  <p>No client cancellations this week</p>
                </div>
              ) : (
                <div className="cancellations-list-admin">
                  {cancellations.map(cancellation => {
                    const client = getClient(cancellation.clientId);
                    const trainer = getTrainer(cancellation.trainerId);
                    
                    return (
                      <div key={cancellation.id} className="cancellation-card-simple">
                        <div className="cancellation-header">
                          <strong>{cancellation.dayTime}</strong>
                        </div>
                        <div className="cancellation-details">
                          <span>{client?.name}</span>
                          <span style={{ color: '#ef4444' }}>{trainer?.name}'s client</span>
                        </div>
                        <div className="cancellation-type-tag">
                          {cancellation.cancellationType === 'late' ? 'Late' : cancellation.cancellationType === 'medical' ? 'Medical' : 'Standard'}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="admin-section full-width">
          <h2>Weekly Schedule</h2>
          <div className="schedule-grid">
            <div className="schedule-header">
              <div className="time-col"></div>
              {DAYS.map(day => (
                <div key={day} className="day-col">{day.slice(0, 3)}</div>
              ))}
            </div>
            {TIME_SLOTS.map(time => (
              <div key={time} className="schedule-row">
                <div className="time-col">{time}</div>
                {DAYS.map(day => {
                  const key = `${day}-${time}`;
                  const daySessions = sessions.filter(s => s.dayTime === key && s.status !== 'cancelled');
                  return (
                    <div key={key} className="day-col">
                      {daySessions.map(session => {
                        const trainer = getTrainer(session.coveringTrainerId || session.trainerId);
                        const client = getClient(session.clientId);
                        return (
                          <div 
                            key={session.id} 
                            className={`schedule-session ${session.status}`}
                            style={{ background: 'rgba(100, 116, 139, 0.2)', borderLeftColor: '#64748b' }}
                          >
                            <span className="session-client">{client?.name?.split(' ')[0]}</span>
                            <span className="session-trainer">{trainer?.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        
        <div className="admin-section full-width">
          <h2>Recent Activity</h2>
          <div className="activity-feed">
            {notifications.slice(0, 10).map(notif => (
              <div key={notif.id} className={`activity-item ${notif.type}`}>
                <span className="activity-time">{notif.timestamp}</span>
                <span className="activity-message">{notif.message}</span>
              </div>
            ))}
            {notifications.length === 0 && (
              <div className="empty-state">
                <p>No recent activity</p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER - TRAINER VIEW
  // ============================================================================
  
  const renderTrainerView = () => {
    const trainer = getTrainer(currentUserId);
    if (!trainer) return null;
    
    const myClients = getTrainerClients(trainer.id);
    const mySessions = sessions.filter(s => 
      s.trainerId === trainer.id && s.status !== 'cancelled'
    );
    const coveringSessions = sessions.filter(s => 
      s.coveringTrainerId === trainer.id && s.status === 'covered'
    );
    
    const myPendingOffers = slotOffers.filter(o => o.trainerId === trainer.id && o.status === 'pending');
    
    // My time off (sessions that need coverage or are covered)
    const myTimeOffSessions = mySessions.filter(s => 
      s.status === 'needs-coverage' || s.status === 'covered'
    );
    const timeOffDays = [...new Set(myTimeOffSessions.map(s => s.dayTime.split('-')[0]))];
    
    return (
      <div className="trainer-view">
        <div className="trainer-header">
          <div className="trainer-avatar large" style={{ background: '#ef4444' }}>
            {trainer.name[0]}
          </div>
          <div>
            <h1>{trainer.name}</h1>
            <p>{myClients.length} clients · {mySessions.filter(s => s.status === 'scheduled').length} sessions this week</p>
          </div>
          <button className="btn-action" onClick={() => setShowModal('requestTimeOff')}>
            <Calendar size={16} />
            Request Time Off
          </button>
          <button className="btn-action emergency" onClick={() => setShowModal('emergencyCallout')}>
            <AlertTriangle size={16} />
            Emergency Callout
          </button>
        </div>
        
        {/* My Time Off Section */}
        {timeOffDays.length > 0 && (
          <div className="time-off-section">
            <h2><Calendar size={18} /> My Time Off</h2>
            <div className="time-off-list">
              {timeOffDays.map(day => {
                const daySessions = myTimeOffSessions.filter(s => s.dayTime.startsWith(day));
                const allCovered = daySessions.every(s => s.status === 'covered');
                const someCovered = daySessions.some(s => s.status === 'covered');
                return (
                  <div key={day} className="time-off-card">
                    <div className="time-off-info">
                      <h3>{day}</h3>
                      <p>
                        {daySessions.length} session{daySessions.length > 1 ? 's' : ''} · 
                        {allCovered ? (
                          <span className="status-covered"> All covered ✓</span>
                        ) : someCovered ? (
                          <span className="status-partial"> Partially covered</span>
                        ) : (
                          <span className="status-pending"> Waiting for coverage</span>
                        )}
                      </p>
                    </div>
                    <button className="btn-cancel-timeoff" onClick={() => cancelTimeOff(trainer.id, day)}>
                      <X size={14} /> Cancel Time Off
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
        
        {/* Trainer Coverage Requests - Gym Wide */}
        {(() => {
          // Filter out this trainer's own requests (they see those in "My Time Off")
          const otherTrainerRequests = upcomingCoverageRequests.filter(r => {
            // Not my own request
            if (r.originalTrainerId === trainer.id) return false;
            // If allowedTrainerIds exists, check if I'm allowed
            if (r.allowedTrainerIds && r.allowedTrainerIds.length > 0) {
              return r.allowedTrainerIds.includes(trainer.id);
            }
            // Fallback for old requests without allowedTrainerIds
            return true;
          });
          
          return (
            <div className="trainer-coverage-requests">
              <h2>Trainer Coverage Requests</h2>
              {otherTrainerRequests.length === 0 ? (
                <div className="empty-state-small">
                  <p>No coverage requests</p>
                </div>
              ) : (
                <div className="coverage-requests-list">
                  {otherTrainerRequests.map(request => {
                    const outTrainer = getTrainer(request.originalTrainerId);
                    const coveringTrainerObj = request.claimedBy ? getTrainer(request.claimedBy) : null;
                    const isCovered = request.status === 'claimed';
                    const isPending = request.status === 'pending';
                    const isMeCovering = request.claimedBy === trainer.id;
                    const [day, time] = request.dayTime.split('-');
                    
                    return (
                      <div key={request.id} className={`coverage-request-card ${request.isEmergency ? 'emergency' : ''} ${isCovered ? 'all-covered' : ''} ${isMeCovering ? 'me-covering' : ''}`}>
                        <div className="coverage-item-left">
                          <div className="coverage-trainer-avatar" style={{ background: '#ef4444' }}>
                            {outTrainer?.name?.[0]}
                          </div>
                          <div className="coverage-item-info">
                            <div className="coverage-trainer-name" style={{ color: '#ef4444' }}>
                              {outTrainer?.name}
                            </div>
                            <div className="coverage-datetime">
                              {request.isEmergency && <AlertTriangle size={12} className="emergency-icon" />}
                              <span className="coverage-day">{day}</span>
                              <span className="coverage-time">{time}</span>
                            </div>
                          </div>
                        </div>
                        <div className="coverage-request-action">
                          {isMeCovering ? (
                            <div className="coverage-me-badge">
                              I'm Covering ✓
                            </div>
                          ) : isCovered ? (
                            <div className="coverage-filled-badge">
                              <span style={{ color: '#ef4444' }}>{coveringTrainerObj?.name}</span> ✓
                            </div>
                          ) : isPending ? (
                            <button className="btn-cover-small" onClick={() => acceptCoverage(request.id, trainer.id)}>
                              I'll Cover
                            </button>
                          ) : null}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}
        
        {/* Pending Slot Offers */}
        {myPendingOffers.length > 0 && (
          <div className="pending-offers">
            <h2>Pending Slot Offers</h2>
            {myPendingOffers.map(offer => {
              const client = getClient(offer.clientId);
              return (
                <div key={offer.id} className="offer-card">
                  <p><strong>{offer.dayTime}</strong> cancelled</p>
                  <p>Offered to: {client?.name}</p>
                  <p className="offer-status">Waiting for response...</p>
                </div>
              );
            })}
          </div>
        )}
        
        {/* Client's Cancellations */}
        {(() => {
          const myCancellations = cancellations.filter(c => 
            c.trainerId === trainer.id && !hasDayTimePassed(c.dayTime)
          );
          
          return (
            <div className="cancellations-section">
              <h2>Client Cancellations</h2>
              {myCancellations.length === 0 ? (
                <div className="empty-state-small">
                  <p>No cancellations</p>
                </div>
              ) : (
                <div className="cancellations-list">
                  {myCancellations.map(cancellation => {
                    const client = getClient(cancellation.clientId);
                    const filledByClient = cancellation.backupFilledBy ? getClient(cancellation.backupFilledBy) : null;
                    const [day, time] = cancellation.dayTime.split('-');
                    
                    return (
                      <div key={cancellation.id} className="trainer-cancellation-card">
                        <div className="cancellation-left">
                          <span className="cancellation-client">{client?.name}</span>
                          <span className="cancellation-separator">—</span>
                          <span className="cancellation-time">{day} {time}</span>
                          <span className={`cancellation-type-tag ${cancellation.cancellationType}`}>
                            {cancellation.cancellationType === 'late' ? 'Late' : 
                             cancellation.cancellationType === 'medical' ? 'Medical' : 'Standard'}
                          </span>
                        </div>
                        <div className="cancellation-right">
                          {cancellation.backupStatus === 'pending' && (
                            <span className="backup-status pending">
                              📤 Requests sent ({cancellation.matchCount})
                            </span>
                          )}
                          {cancellation.backupStatus === 'filled' && filledByClient && (
                            <span className="backup-status filled">
                              ✅ {filledByClient.name} confirmed
                            </span>
                          )}
                          {cancellation.backupStatus === 'no-match' && (
                            <span className="backup-status no-match">
                              ⚠️ No backups available
                            </span>
                          )}
                          {cancellation.backupStatus === 'all-declined' && (
                            <span className="backup-status declined">
                              ❌ All declined
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })()}
        
        <div className="trainer-section full-width">
          <div className="section-header">
            <h2>My Schedule</h2>
          </div>
          <div className="schedule-grid">
            <div className="schedule-header">
              <div className="time-col"></div>
              {DAYS.map(day => (
                <div key={day} className="day-col">{day.slice(0, 3)}</div>
              ))}
            </div>
            {TIME_SLOTS.map(time => {
              return (
                <div key={time} className="schedule-row">
                  <div className="time-col">{time}</div>
                  {DAYS.map(day => {
                    const key = `${day}-${time}`;
                    const session = [...mySessions, ...coveringSessions].find(s => 
                      s.dayTime === key && s.status !== 'cancelled'
                    );
                    
                    if (!session) {
                      return (
                        <div 
                          key={key} 
                          className="day-col empty clickable"
                          onClick={() => { setModalData({ day, time, dayTime: key }); setShowModal('addSession'); }}
                        >
                          <div className="empty-slot-hint">+</div>
                        </div>
                      );
                    }
                    
                    const client = getClient(session.clientId);
                    const isCovering = session.coveringTrainerId === trainer.id;
                    const isMyCoveredSession = session.trainerId === trainer.id && session.status === 'covered';
                    const coveringTrainerObj = session.coveringTrainerId ? getTrainer(session.coveringTrainerId) : null;
                    
                    return (
                      <div key={key} className="day-col">
                        <div 
                          className={`schedule-session trainer-session ${session.status} ${isCovering ? 'covering' : ''}`}
                          style={{ background: 'rgba(100, 116, 139, 0.2)', borderLeftColor: '#64748b' }}
                          onClick={() => { setModalData(session); setShowModal('sessionDetail'); }}
                        >
                          <span className="session-client">{client?.name?.split(' ')[0]}</span>
                          {isCovering && <span className="session-badge covering">Covering</span>}
                          {session.status === 'needs-coverage' && <span className="session-badge needs">Needs Cover</span>}
                          {isMyCoveredSession && coveringTrainerObj && (
                            <span className="session-badge covered">{coveringTrainerObj.name}</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
          
        <div className="trainer-section full-width">
          <div className="section-header">
            <h2>My Clients</h2>
            <button className="btn-add" onClick={() => setShowModal('addClient')}>
              <UserPlus size={16} /> Add Client
            </button>
          </div>
          <div className="clients-grid">
              {myClients.map(client => (
                <div key={client.id} className="client-card" onClick={() => { setModalData(client); setShowModal('clientDetail'); }}>
                  <div className="client-avatar">{client.name.split(' ').map(n => n[0]).join('')}</div>
                  <div className="client-info">
                    <h4>{client.name}</h4>
                    <p>{client.recurringSchedule.join(', ')}</p>
                    <p className="backup-count">{client.backupAvailability.length} backup slots</p>
                  </div>
                  <ChevronRight size={16} />
                </div>
              ))}
            </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER - CLIENT VIEW
  // ============================================================================
  
  const renderClientView = () => {
    const client = getClient(currentUserId);
    if (!client) return null;
    
    const trainer = getTrainer(client.trainerId);
    const mySessions = sessions.filter(s => s.clientId === client.id && s.status !== 'cancelled');
    const myOffers = slotOffers.filter(o => o.clientId === client.id && o.status === 'pending');
    
    return (
      <div className="client-view">
        <div className="client-header">
          <div className="client-avatar large">{client.name.split(' ').map(n => n[0]).join('')}</div>
          <div>
            <h1>Hi, {client.name.split(' ')[0]}!</h1>
            <p>Training with <strong style={{ color: '#ef4444' }}>{trainer?.name}</strong></p>
          </div>
        </div>
        
        {/* Slot Offers */}
        {myOffers.length > 0 && (
          <div className="slot-offers">
            {myOffers.map(offer => (
              <div key={offer.id} className="offer-banner">
                <div className="offer-icon">🎉</div>
                <div className="offer-content">
                  <h3>Slot Opened Up!</h3>
                  <p>A <strong>{offer.dayTime}</strong> slot is available with {trainer?.name}</p>
                  <p className="offer-expires">Expires in 2 hours</p>
                </div>
                <div className="offer-actions">
                  <button className="btn-book" onClick={() => acceptSlotOffer(offer.id)}>Yes, Book It!</button>
                  <button className="btn-pass" onClick={() => declineSlotOffer(offer.id)}>No Thanks</button>
                </div>
              </div>
            ))}
          </div>
        )}
        
        <div className="client-sections">
          <div className="client-section">
            <h2>Upcoming Sessions</h2>
            <div className="sessions-list">
              {mySessions.length === 0 ? (
                <div className="empty-state"><Calendar size={32} /><p>No upcoming sessions</p></div>
              ) : (
                mySessions.map(session => {
                  const sessionTrainer = session.coveringTrainerId ? getTrainer(session.coveringTrainerId) : getTrainer(session.trainerId);
                  const originalTrainer = session.coveringTrainerId ? getTrainer(session.trainerId) : null;
                  const [day, time] = session.dayTime.split('-');
                  const isLate = day === 'Monday';
                  
                  return (
                    <div key={session.id} className={`session-item ${session.status}`}>
                      <div className="session-date">
                        <div className="session-day">{day}</div>
                        <div className="session-time">{time}</div>
                      </div>
                      <div className="session-details">
                        <div className="session-trainer" style={{ color: '#ef4444' }}>
                          {sessionTrainer?.name}
                          {originalTrainer && <span className="covering-for"> (covering for {originalTrainer?.name})</span>}
                        </div>
                        {session.status === 'needs-coverage' && <span className="session-status-text">Finding coverage...</span>}
                      </div>
                      {session.status === 'scheduled' && (
                        <button className="btn-cancel" onClick={() => { setModalData({ session, isLate }); setShowModal('cancelSession'); }}>Cancel</button>
                      )}
                      {session.status === 'needs-coverage' && <span className="needs-badge">Pending</span>}
                      {session.status === 'covered' && <span className="coverage-badge">Covered</span>}
                    </div>
                  );
                })
              )}
            </div>
          </div>
          
          <div className="client-section">
            <h2>Backup Availability</h2>
            <p className="section-desc">Mark times you could train if a slot opens up</p>
            <button className="btn-edit-availability" onClick={() => setShowModal('editBackupAvailability')}>
              <Edit size={16} /> Edit Availability
            </button>
            <div className="backup-slots">
              {client.backupAvailability.length === 0 ? (
                <p className="no-backup">No backup times set</p>
              ) : (
                client.backupAvailability.map(slot => (
                  <div key={slot} className="backup-slot"><Clock size={14} />{slot}</div>
                ))
              )}
            </div>
          </div>
        </div>
        
        <div className="client-section">
          <h2>Your Trainer</h2>
          <div className="trainer-info-card" style={{ borderColor: '#64748b' }}>
            <div className="trainer-avatar" style={{ background: '#ef4444' }}>{trainer?.name[0]}</div>
            <div className="trainer-details">
              <h3>{trainer?.name}</h3>
              <p><Phone size={14} /> {trainer?.phone}</p>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER - MODALS
  // ============================================================================
  
  const renderModals = () => {
    if (!showModal) return null;
    
    return (
      <div className="modal-overlay" onClick={() => setShowModal(null)}>
        <div className="modal" onClick={e => e.stopPropagation()}>
          
          {showModal === 'selectTrainer' && (
            <>
              <div className="modal-header">
                <h2>Select Trainer</h2>
                <button className="modal-close" onClick={() => setShowModal(null)}><X size={20} /></button>
              </div>
              <div className="modal-body">
                {trainers.map(trainer => (
                  <div key={trainer.id} className="select-item" onClick={() => { setCurrentUserId(trainer.id); setCurrentView('trainer'); setShowModal(null); }}>
                    <div className="trainer-avatar" style={{ background: '#ef4444' }}>{trainer.name[0]}</div>
                    <span>{trainer.name}</span>
                    <ChevronRight size={16} />
                  </div>
                ))}
              </div>
            </>
          )}
          
          {showModal === 'selectClient' && (
            <>
              <div className="modal-header">
                <h2>Select Client</h2>
                <button className="modal-close" onClick={() => setShowModal(null)}><X size={20} /></button>
              </div>
              <div className="modal-body">
                {clients.map(client => {
                  const trainer = getTrainer(client.trainerId);
                  return (
                    <div key={client.id} className="select-item" onClick={() => { setCurrentUserId(client.id); setCurrentView('client'); setShowModal(null); }}>
                      <div className="client-avatar">{client.name.split(' ').map(n => n[0]).join('')}</div>
                      <div>
                        <span>{client.name}</span>
                        <small style={{ color: '#ef4444' }}>Trainer: {trainer?.name}</small>
                      </div>
                      <ChevronRight size={16} />
                    </div>
                  );
                })}
              </div>
            </>
          )}
          
          {showModal === 'addClient' && <AddClientModal trainerId={currentUserId} onAdd={addClient} onClose={() => setShowModal(null)} trainer={getTrainer(currentUserId)} />}
          
          {showModal === 'cancelSession' && modalData && (
            <CancelSessionModal 
              session={modalData.session}
              isLate={modalData.isLate}
              client={getClient(modalData.session.clientId)}
              onCancel={cancelSession}
              onClose={() => setShowModal(null)}
            />
          )}
          
          {showModal === 'editBackupAvailability' && (
            <EditBackupModal 
              client={getClient(currentUserId)}
              trainer={getTrainer(getClient(currentUserId)?.trainerId)}
              onSave={updateBackupAvailability}
              onClose={() => setShowModal(null)}
            />
          )}
          
          {showModal === 'requestTimeOff' && (
            <TimeOffModal 
              trainer={getTrainer(currentUserId)}
              trainers={trainers}
              clients={clients}
              sessions={sessions.filter(s => s.trainerId === currentUserId && s.status === 'scheduled')}
              onRequest={(requestData) => { requestTimeOffEnhanced(currentUserId, requestData, false); setShowModal(null); }}
              onClose={() => setShowModal(null)}
              isEmergency={false}
            />
          )}
          
          {showModal === 'emergencyCallout' && (
            <TimeOffModal 
              trainer={getTrainer(currentUserId)}
              trainers={trainers}
              clients={clients}
              sessions={sessions.filter(s => s.trainerId === currentUserId && s.status === 'scheduled')}
              onRequest={(requestData) => { requestTimeOffEnhanced(currentUserId, requestData, true); setShowModal(null); }}
              onClose={() => setShowModal(null)}
              isEmergency={true}
            />
          )}
          
          {showModal === 'sessionDetail' && modalData && (
            <SessionDetailModal
              session={modalData}
              client={getClient(modalData.clientId)}
              trainer={getTrainer(modalData.trainerId)}
              coveringTrainer={modalData.coveringTrainerId ? getTrainer(modalData.coveringTrainerId) : null}
              onCancel={cancelSession}
              onClose={() => setShowModal(null)}
            />
          )}
          
          {showModal === 'clientDetail' && modalData && (
            <ClientDetailModal
              client={modalData}
              trainer={getTrainer(modalData.trainerId)}
              sessions={sessions.filter(s => s.clientId === modalData.id)}
              onClose={() => setShowModal(null)}
            />
          )}
          
          {showModal === 'addSession' && modalData && (
            <AddSessionModal
              dayTime={modalData.dayTime}
              day={modalData.day}
              time={modalData.time}
              trainer={getTrainer(currentUserId)}
              clients={clients.filter(c => c.trainerId === currentUserId)}
              onAdd={(clientId) => { 
                addManualSession(currentUserId, clientId, modalData.dayTime); 
                setShowModal(null); 
              }}
              onClose={() => setShowModal(null)}
            />
          )}
        </div>
      </div>
    );
  };

  // ============================================================================
  // RENDER - NAV BAR
  // ============================================================================
  
  const renderNavBar = () => (
    <nav className="nav-bar">
      <div className="nav-brand">
        <div className="nav-logo"><Zap size={20} /></div>
        <div>
          <span className="nav-title">SpotMe</span>
          <span className="nav-subtitle">Boston Barbell</span>
        </div>
      </div>
      <div className="nav-tabs">
        <button className={`nav-tab ${currentView === 'admin' ? 'active' : ''}`} onClick={() => { setCurrentView('admin'); setCurrentUserId(null); }}>
          <Building size={16} /> Admin
        </button>
        <button className={`nav-tab ${currentView === 'trainer' ? 'active' : ''}`} onClick={() => setShowModal('selectTrainer')}>
          <User size={16} /> Trainer
        </button>
        <button className={`nav-tab ${currentView === 'client' ? 'active' : ''}`} onClick={() => setShowModal('selectClient')}>
          <Users size={16} /> Client
        </button>
      </div>
      <div className="nav-notifications">
        <Bell size={20} />
        {notifications.length > 0 && <span className="notif-badge">{Math.min(notifications.length, 9)}</span>}
      </div>
    </nav>
  );

  // ============================================================================
  // MAIN RENDER
  // ============================================================================
  
  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        * { box-sizing: border-box; margin: 0; padding: 0; }
        
        .app {
          min-height: 100vh;
          background: #0a0a0a;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          color: #e2e8f0;
        }
        
        /* Navigation */
        .nav-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 24px;
          background: #111111;
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          position: sticky;
          top: 0;
          z-index: 100;
        }
        
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }
        
        .nav-logo {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #ef4444, #dc2626);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(239, 68, 68, 0.25);
        }
        
        .nav-title {
          font-size: 19px;
          font-weight: 700;
          display: block;
          color: #f8fafc;
          letter-spacing: -0.02em;
        }
        
        .nav-subtitle {
          font-size: 11px;
          color: #64748b;
          display: block;
        }
        
        .nav-tabs {
          display: flex;
          gap: 4px;
          background: #1a1a1a;
          padding: 4px;
          border-radius: 10px;
        }
        
        .nav-tab {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 9px 16px;
          border: none;
          background: transparent;
          color: #94a3b8;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          border-radius: 8px;
          transition: all 0.15s ease;
          font-family: inherit;
        }
        
        .nav-tab:hover { color: #f1f5f9; background: #141414; }
        .nav-tab.active { background: #ef4444; color: #fff; box-shadow: 0 2px 8px rgba(239, 68, 68, 0.25); }
        
        .nav-notifications {
          position: relative;
          cursor: pointer;
          padding: 8px;
          border-radius: 8px;
          transition: background 0.15s;
        }
        
        .nav-notifications:hover { background: #141414; }
        
        .notif-badge {
          position: absolute;
          top: 2px;
          right: 2px;
          width: 18px;
          height: 18px;
          background: #ef4444;
          border-radius: 50%;
          font-size: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }
        
        /* Admin View */
        .admin-view { padding: 24px; max-width: 1400px; margin: 0 auto; }
        .admin-header { margin-bottom: 28px; }
        .admin-header h1 { font-size: 28px; font-weight: 700; color: #f8fafc; letter-spacing: -0.02em; }
        .admin-header p { color: #64748b; font-size: 14px; margin-top: 4px; }
        
        .admin-stats {
          display: flex;
          gap: 16px;
          margin-bottom: 28px;
        }
        
        .stat-card {
          background: #111111;
          border-radius: 14px;
          padding: 22px 32px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .stat-value { font-size: 32px; font-weight: 700; color: #f8fafc; }
        .stat-label { font-size: 13px; color: #64748b; margin-top: 6px; }
        
        .admin-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 28px;
        }
        
        .admin-grid-equal {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 24px;
          margin-bottom: 28px;
        }
        
        .admin-section {
          background: #111111;
          border-radius: 16px;
          padding: 22px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .admin-section-scroll {
          background: #111111;
          border-radius: 16px;
          padding: 22px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          flex-direction: column;
          min-height: 300px;
          max-height: 400px;
        }
        
        .admin-section-scroll h2 { font-size: 15px; font-weight: 600; margin-bottom: 18px; flex-shrink: 0; color: #e2e8f0; }
        
        .section-scroll-content {
          flex: 1;
          overflow-y: auto;
        }
        
        .section-scroll-content::-webkit-scrollbar { width: 4px; }
        .section-scroll-content::-webkit-scrollbar-track { background: transparent; }
        .section-scroll-content::-webkit-scrollbar-thumb { background: rgba(255, 255, 255, 0.1); border-radius: 2px; }
        
        .admin-section.full-width { grid-column: 1 / -1; margin-bottom: 28px; }
        .admin-section h2 { font-size: 15px; font-weight: 600; margin-bottom: 18px; color: #e2e8f0; }
        
        .trainer-cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; }
        .trainer-cards-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
        
        .trainer-card {
          background: #141414;
          border-radius: 12px;
          padding: 16px;
          border-left: 3px solid;
          transition: background 0.15s;
        }
        
        .trainer-card:hover { background: #1a1a1a; }
        .trainer-card.clickable { cursor: pointer; }
        
        .trainer-card-header { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }
        
        .trainer-avatar {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 16px;
          color: #fff;
        }
        
        .trainer-avatar.large { width: 56px; height: 56px; font-size: 22px; }
        .trainer-card h3 { font-size: 15px; font-weight: 600; color: #f1f5f9; }
        .trainer-phone { font-size: 12px; color: #64748b; }
        
        .trainer-card-stats { display: flex; gap: 16px; font-size: 13px; color: #94a3b8; }
        .trainer-card-stats strong { color: #f1f5f9; }
        
        .empty-state { text-align: center; padding: 40px 20px; color: #64748b; }
        .empty-state svg { margin-bottom: 12px; opacity: 0.4; }
        
        .coverage-list { display: flex; flex-direction: column; gap: 10px; }
        
        .coverage-item {
          background: #141414;
          border-radius: 12px;
          padding: 14px 16px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-left: 3px solid #fbbf24;
          transition: background 0.15s;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .coverage-item:hover { background: #141414; }
        
        .coverage-item.emergency { border-left-color: #f87171; background: rgba(248, 113, 113, 0.08); }
        .coverage-item.covered { border-left-color: #4ade80; background: rgba(74, 222, 128, 0.06); }
        
        .coverage-item-left { display: flex; align-items: center; gap: 12px; }
        
        .coverage-trainer-avatar {
          width: 38px;
          height: 38px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 15px;
          color: #fff;
          flex-shrink: 0;
        }
        
        .coverage-item-info { display: flex; flex-direction: column; gap: 2px; }
        
        .coverage-trainer-name {
          font-size: 15px;
          font-weight: 600;
          color: #f1f5f9;
        }
        
        .coverage-datetime {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          color: #94a3b8;
        }
        
        .coverage-day { font-weight: 500; }
        .coverage-time { color: #64748b; }
        
        .coverage-item-right { flex-shrink: 0; }
        
        .coverage-needs-badge {
          background: rgba(251, 191, 36, 0.15);
          color: #fbbf24;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .coverage-filled-badge {
          background: rgba(74, 222, 128, 0.12);
          color: #4ade80;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 500;
        }
        
        .coverage-me-badge {
          background: rgba(96, 165, 250, 0.15);
          color: #60a5fa;
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
        }
        
        .coverage-request-card.me-covering {
          border-left-color: #60a5fa;
          background: rgba(96, 165, 250, 0.08);
        }
        
        .emergency-icon { color: #f87171; }
        
        .coverage-header { display: flex; align-items: center; gap: 8px; margin-bottom: 8px; }
        
        .coverage-details { display: flex; gap: 16px; font-size: 13px; color: #94a3b8; margin-bottom: 10px; }
        .trainer-out { color: #fbbf24; }
        .trainer-out strong { margin-left: 4px; color: #f1f5f9; }
        .covered .trainer-out { color: #94a3b8; }
        
        .coverage-eligible { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; }
        .eligible-label { font-size: 12px; color: #64748b; margin-right: 4px; }
        
        .coverage-status-filled { 
          font-size: 13px; 
          color: #4ade80; 
          padding-top: 10px; 
          border-top: 1px solid rgba(255, 255, 255, 0.08); 
        }
        
        .eligible-trainer {
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          color: #fff;
        }
        
        .coverage-item.no-coverage { border-left-color: #f87171; }
        
        .coverage-status-none {
          font-size: 13px;
          color: #f87171;
          padding-top: 10px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        /* Grouped Coverage Item (Admin) */
        .coverage-item-grouped {
          background: #141414;
          border-radius: 12px;
          padding: 14px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-left: 3px solid #fbbf24;
        }
        
        .coverage-item-grouped.emergency { border-left-color: #f87171; background: rgba(248, 113, 113, 0.08); }
        .coverage-item-grouped.covered { border-left-color: #4ade80; background: rgba(74, 222, 128, 0.06); }
        
        .coverage-day { color: #94a3b8; font-weight: 400; margin-left: 4px; }
        
        .coverage-times { display: flex; flex-wrap: wrap; gap: 8px; margin: 10px 0; }
        
        .time-slot {
          background: #141414;
          padding: 4px 10px;
          border-radius: 6px;
          font-size: 12px;
          color: #e2e8f0;
        }
        
        .time-slot.filled { background: rgba(74, 222, 128, 0.15); color: #4ade80; }
        .time-slot .filled-by { font-size: 11px; }
        
        /* Trainer Coverage Requests Section (Trainer View) */
        .trainer-coverage-requests {
          background: #111111;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 24px;
        }
        
        .trainer-coverage-requests h2 { 
          font-size: 15px; 
          margin-bottom: 18px; 
          color: #e2e8f0; 
        }
        
        .empty-state-small { 
          text-align: center; 
          padding: 20px; 
          color: #64748b; 
          font-size: 13px;
        }
        
        .coverage-requests-list { display: flex; flex-direction: column; gap: 10px; }
        
        .coverage-request-card {
          background: #141414;
          border-radius: 12px;
          padding: 14px 16px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-left: 3px solid #fbbf24;
          display: flex;
          align-items: center;
          justify-content: space-between;
          transition: background 0.15s;
        }
        
        .coverage-request-card:hover { background: #141414; }
        
        .coverage-request-card.emergency { border-left-color: #f87171; background: rgba(248, 113, 113, 0.08); }
        .coverage-request-card.all-covered { border-left-color: #4ade80; background: rgba(74, 222, 128, 0.06); }
        
        .coverage-request-header { display: flex; align-items: center; gap: 8px; }
        
        .coverage-request-action { display: flex; align-items: center; }
        
        .filled-by-text { font-size: 13px; }
        
        .btn-cover-small {
          padding: 6px 14px;
          border-radius: 8px;
          border: none;
          background: #4ade80;
          color: #0c1222;
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.15s;
        }
        
        .btn-cover-small:hover { background: #22c55e; transform: translateY(-1px); }
        
        /* Simplified Cancellation Card */
        .cancellation-card-simple {
          background: #141414;
          border-radius: 12px;
          padding: 14px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          gap: 12px;
          transition: background 0.15s;
        }
        
        .cancellation-card-simple:hover { background: #141414; }
        
        .cancellation-card-simple .cancellation-header {
          margin-bottom: 0;
        }
        
        .cancellation-card-simple .cancellation-details {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 2px;
          margin-bottom: 0;
          color: #94a3b8;
        }
        
        .cancellation-type-tag {
          font-size: 11px;
          padding: 4px 10px;
          border-radius: 6px;
          background: #1a1a1a;
          color: #94a3b8;
        }
        
        /* Schedule Grid */
        .schedule-grid { overflow-x: auto; }
        .schedule-header, .schedule-row { display: grid; grid-template-columns: 80px repeat(6, 1fr); gap: 6px; }
        .schedule-header { margin-bottom: 10px; }
        
        .time-col {
          font-size: 11px;
          color: #64748b;
          padding: 8px 4px;
          font-family: 'Inter', monospace;
        }
        
        .day-col { font-size: 12px; font-weight: 600; color: #94a3b8; padding: 8px; text-align: center; }
        
        .schedule-row .day-col {
          background: #141414;
          border-radius: 8px;
          min-height: 50px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          padding: 5px;
        }
        
        .schedule-session {
          padding: 5px 7px;
          border-radius: 6px;
          border-left: 2px solid;
          font-size: 10px;
        }
        
        .session-client { display: block; font-weight: 600; color: #f1f5f9; }
        .session-trainer { display: block; color: #94a3b8; }
        
        .schedule-session.needs-coverage { background: rgba(251, 191, 36, 0.15) !important; border-left-color: #fbbf24 !important; }
        .schedule-session.covered { background: rgba(74, 222, 128, 0.15) !important; border-left-color: #4ade80 !important; }
        
        /* Empty slot styles */
        .day-col.empty.clickable {
          cursor: pointer;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .day-col.empty.clickable:hover {
          background: rgba(96, 165, 250, 0.1);
          border: 1px dashed rgba(96, 165, 250, 0.3);
        }
        
        .day-col.empty.clickable:hover .empty-slot-hint {
          opacity: 1;
        }
        
        .empty-slot-hint {
          opacity: 0;
          color: #60a5fa;
          font-size: 16px;
          font-weight: 500;
          transition: opacity 0.15s;
        }
        
        /* Add Session Modal */
        .add-session-time {
          display: flex;
          align-items: center;
          gap: 8px;
          background: rgba(96, 165, 250, 0.1);
          color: #60a5fa;
          padding: 14px 18px;
          border-radius: 12px;
          margin-bottom: 20px;
          font-weight: 500;
        }
        
        .add-session-time-divider { color: #64748b; }
        
        .form-group {
          margin-bottom: 20px;
        }
        
        .form-group label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #94a3b8;
          margin-bottom: 8px;
        }
        
        .form-select {
          width: 100%;
          padding: 12px 14px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: #111111;
          color: #f1f5f9;
          font-size: 14px;
          font-family: inherit;
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E");
          background-repeat: no-repeat;
          background-position: right 12px center;
        }
        
        .form-select:focus {
          outline: none;
          border-color: #60a5fa;
        }
        
        .modal-actions {
          display: flex;
          gap: 12px;
          margin-top: 24px;
        }
        
        .modal-actions .btn-secondary {
          flex: 1;
        }
        
        .modal-actions .btn-primary {
          flex: 1;
          background: #60a5fa;
          border: none;
          color: #fff;
          padding: 12px 20px;
          border-radius: 10px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
        }
        
        .modal-actions .btn-primary:hover { background: #3b82f6; }
        .modal-actions .btn-primary:disabled { 
          background: rgba(96, 165, 250, 0.3); 
          cursor: not-allowed; 
        }
        
        /* Activity Feed */
        .activity-feed { max-height: 300px; overflow-y: auto; }
        
        .activity-item {
          display: flex;
          gap: 12px;
          padding: 12px;
          border-radius: 10px;
          margin-bottom: 8px;
          background: #141414;
          align-items: center;
        }
        
        .activity-item.success { border-left: 3px solid #4ade80; }
        .activity-item.warning { border-left: 3px solid #fbbf24; }
        .activity-item.info { border-left: 3px solid #64748b; }
        
        .activity-time { font-size: 11px; color: #64748b; font-family: 'Inter', monospace; min-width: 70px; }
        .activity-message { font-size: 13px; color: #e2e8f0; }
        
        /* Trainer View */
        .trainer-view { padding: 24px; max-width: 960px; margin: 0 auto; }
        
        .trainer-header {
          display: flex;
          align-items: center;
          gap: 18px;
          padding: 26px;
          border-radius: 16px;
          margin-bottom: 28px;
          background: #111111;
          border: 1px solid rgba(255, 255, 255, 0.06);
          flex-wrap: wrap;
        }
        
        .trainer-header h1 { font-size: 24px; color: #f1f5f9; letter-spacing: -0.02em; }
        .trainer-header p { color: #94a3b8; font-size: 14px; }
        
        .btn-action {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border-radius: 10px;
          border: 1px solid rgba(148, 163, 184, 0.15);
          background: #1a1a1a;
          color: #f1f5f9;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.15s;
          font-family: inherit;
          margin-left: auto;
        }
        
        .btn-action:hover { background: #1a1a1a; }
        .btn-action.emergency { border-color: rgba(248, 113, 113, 0.4); color: #f87171; margin-left: 8px; }
        .btn-action.emergency:hover { background: rgba(248, 113, 113, 0.15); }
        
        /* Time Off Section */
        .time-off-section {
          background: #111111;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 28px;
        }
        
        .time-off-section h2 { display: flex; align-items: center; gap: 8px; font-size: 15px; margin-bottom: 18px; color: #e2e8f0; }
        .time-off-list { display: flex; flex-direction: column; gap: 10px; }
        
        .time-off-card {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 18px;
          background: #1a1a1a;
          border-radius: 12px;
        }
        
        .time-off-info h3 { font-size: 15px; margin-bottom: 4px; color: #f1f5f9; }
        .time-off-info p { font-size: 13px; color: #94a3b8; }
        .status-covered { color: #4ade80; }
        .status-partial { color: #fbbf24; }
        .status-pending { color: #94a3b8; }
        
        .btn-cancel-timeoff {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px solid rgba(248, 113, 113, 0.35);
          background: transparent;
          color: #f87171;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.15s;
        }
        
        .btn-cancel-timeoff:hover { background: rgba(248, 113, 113, 0.12); }
        
        /* Coverage Opportunities */
        .coverage-opportunities {
          background: linear-gradient(135deg, rgba(251, 191, 36, 0.08), rgba(251, 191, 36, 0.03));
          border: 1px solid rgba(251, 191, 36, 0.2);
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 28px;
        }
        
        .coverage-opportunities h2 { display: flex; align-items: center; gap: 8px; font-size: 15px; margin-bottom: 18px; color: #fbbf24; }
        
        .coverage-card {
          background: #1a1a1a;
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 12px;
          display: flex;
          align-items: center;
          gap: 16px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .coverage-card.emergency { border-color: rgba(248, 113, 113, 0.35); }
        
        .emergency-badge {
          background: #f87171;
          color: #fff;
          padding: 5px 12px;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        .coverage-info { flex: 1; }
        .coverage-info h3 { font-size: 16px; margin-bottom: 4px; color: #f1f5f9; }
        .coverage-info p { font-size: 13px; color: #94a3b8; }
        
        .coverage-actions { display: flex; gap: 8px; }
        
        .btn-accept, .btn-decline {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 10px 18px;
          border-radius: 10px;
          border: none;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.15s;
        }
        
        .btn-accept { background: #4ade80; color: #0c1222; }
        .btn-accept:hover { transform: translateY(-1px); box-shadow: 0 4px 12px rgba(74, 222, 128, 0.25); }
        .btn-decline { background: #141414; color: #94a3b8; }
        .btn-decline:hover { background: #111111; }
        
        /* Pending Offers */
        .pending-offers {
          background: #111111;
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 28px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .pending-offers h2 { font-size: 15px; margin-bottom: 18px; color: #e2e8f0; }
        .offer-card { background: #1a1a1a; border-radius: 12px; padding: 14px; }
        .offer-status { color: #fbbf24; font-size: 12px; margin-top: 8px; }
        
        /* Sessions I'm Covering */
        .covering-section {
          background: linear-gradient(135deg, rgba(74, 222, 128, 0.08), rgba(74, 222, 128, 0.03));
          border: 1px solid rgba(74, 222, 128, 0.2);
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 28px;
        }
        
        .covering-section h2 { display: flex; align-items: center; gap: 8px; font-size: 15px; margin-bottom: 18px; color: #4ade80; }
        .covering-list { display: flex; flex-direction: column; gap: 10px; }
        
        .covering-card {
          background: #1a1a1a;
          border-radius: 12px;
          padding: 14px 18px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .covering-info h3 { font-size: 15px; margin-bottom: 4px; color: #f1f5f9; }
        .covering-info p { font-size: 13px; color: #94a3b8; }
        
        /* Client's Cancellations (Trainer View) */
        .cancellations-section {
          background: #111111;
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 16px;
          padding: 22px;
          margin-bottom: 28px;
        }
        
        .cancellations-section h2 { font-size: 15px; margin-bottom: 18px; color: #e2e8f0; }
        .cancellations-list { display: flex; flex-direction: column; gap: 10px; }
        
        .trainer-cancellation-card {
          background: #1a1a1a;
          border-radius: 12px;
          padding: 14px 18px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }
        
        .cancellation-left {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }
        
        .cancellation-client {
          font-weight: 600;
          color: #f1f5f9;
        }
        
        .cancellation-separator {
          color: #64748b;
        }
        
        .cancellation-time {
          color: #94a3b8;
          font-size: 13px;
        }
        
        .cancellation-type-tag {
          font-size: 11px;
          font-weight: 500;
          padding: 3px 8px;
          border-radius: 4px;
          background: rgba(100, 116, 139, 0.3);
          color: #94a3b8;
        }
        
        .cancellation-type-tag.late {
          background: rgba(251, 191, 36, 0.15);
          color: #fbbf24;
        }
        
        .cancellation-type-tag.medical {
          background: rgba(96, 165, 250, 0.15);
          color: #60a5fa;
        }
        
        .cancellation-right {
          flex-shrink: 0;
        }
        
        .backup-status {
          font-size: 13px;
          font-weight: 500;
          white-space: nowrap;
        }
        
        .backup-status.pending {
          color: #fbbf24;
        }
        
        .backup-status.filled {
          color: #4ade80;
        }
        
        .backup-status.no-match {
          color: #94a3b8;
        }
        
        .backup-status.declined {
          color: #f87171;
        }
        
        .trainer-cancellation-card.status-pending { border-left-color: #fbbf24; }
        .trainer-cancellation-card.status-filled { border-left-color: #4ade80; background: rgba(74, 222, 128, 0.06); }
        .trainer-cancellation-card.status-unfilled { border-left-color: #64748b; }
        
        .trainer-cancellation-card-simple {
          background: #1a1a1a;
          border-radius: 12px;
          padding: 14px 18px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        
        .cancellation-main { font-size: 14px; margin-bottom: 4px; color: #f1f5f9; }
        .trainer-cancellation-card-simple .cancellation-main { margin-bottom: 0; }
        .cancellation-type { font-size: 12px; color: #94a3b8; margin-bottom: 8px; }
        .cancellation-backup-status { font-size: 13px; padding-top: 8px; border-top: 1px solid #333; }
        .cancellation-backup-status.status-pending { color: #EAB308; }
        .cancellation-backup-status.status-filled { color: #22C55E; }
        .cancellation-backup-status.status-unfilled { color: #888; }
        
        /* Admin Cancellations Grid */
        .cancellations-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 12px;
        }
        
        .cancellations-list-admin {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .cancellation-card {
          background: #1a1a1a;
          border-radius: 12px;
          padding: 14px 16px;
          border-left: 3px solid #666;
        }
        
        .cancellation-card.status-pending { border-left-color: #EAB308; }
        .cancellation-card.status-filled { border-left-color: #22C55E; background: rgba(34, 197, 94, 0.05); }
        .cancellation-card.status-unfilled { border-left-color: #666; }
        
        .cancellation-header { margin-bottom: 8px; }
        .cancellation-details { display: flex; flex-direction: column; gap: 4px; font-size: 13px; color: #94a3b8; margin-bottom: 10px; }
        .cancellation-backup { font-size: 13px; padding-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.08); }
        .cancellation-backup.status-pending { color: #fbbf24; }
        .cancellation-backup.status-filled { color: #4ade80; }
        .cancellation-backup.status-unfilled { color: #94a3b8; }
        
        /* Trainer Sections */
        .trainer-sections { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; }
        
        .trainer-section {
          background: #111111;
          border-radius: 16px;
          padding: 22px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          margin-bottom: 28px;
        }
        
        .trainer-section.full-width { width: 100%; }
        
        .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 18px; }
        .section-header h2 { font-size: 15px; font-weight: 600; color: #e2e8f0; }
        
        .btn-add {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 14px;
          border-radius: 8px;
          border: 1px dashed rgba(148, 163, 184, 0.25);
          background: transparent;
          color: #e2e8f0;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.15s;
        }
        
        .btn-add:hover { background: #1a1a1a; border-color: rgba(255, 255, 255, 0.12); }
        
        /* Trainer Schedule Grid */
        .trainer-session { cursor: pointer; transition: opacity 0.15s; }
        .trainer-session:hover { opacity: 0.85; }
        
        .session-badge {
          display: block;
          font-size: 8px;
          padding: 2px 5px;
          border-radius: 4px;
          margin-top: 2px;
          text-transform: uppercase;
          font-weight: 600;
        }
        
        .session-badge.covering { background: #4ade80; color: #0c1222; }
        .session-badge.needs { background: #fbbf24; color: #0c1222; }
        .session-badge.covered { background: #60a5fa; color: #fff; }
        
        /* Clients Grid */
        .clients-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 14px;
        }
        
        .my-schedule { display: flex; flex-direction: column; gap: 16px; }
        .schedule-day h3 { font-size: 13px; color: #64748b; margin-bottom: 8px; text-transform: uppercase; letter-spacing: 1px; }
        
        .session-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: #1a1a1a;
          border-radius: 12px;
          margin-bottom: 8px;
          cursor: pointer;
          border: 1px solid transparent;
          transition: all 0.15s;
        }
        
        .session-card:hover { border-color: #333; }
        .session-card.needs-coverage { border-color: #EAB308; background: rgba(234, 179, 8, 0.1); }
        .session-card.covering { border-color: #22C55E; }
        
        .session-card .session-time { font-size: 14px; font-weight: 600; color: #fff; min-width: 70px; }
        .session-client-name { flex: 1; font-size: 14px; color: #f1f5f9; }
        
        .coverage-badge, .needs-badge, .covered-by-badge {
          padding: 4px 8px;
          border-radius: 6px;
          font-size: 10px;
          font-weight: 600;
          text-transform: uppercase;
        }
        
        .coverage-badge { background: rgba(34, 197, 94, 0.2); color: #22C55E; }
        .needs-badge { background: rgba(234, 179, 8, 0.2); color: #EAB308; }
        .covered-by-badge { background: rgba(34, 197, 94, 0.2); color: #22C55E; text-transform: none; font-weight: 500; }
        
        /* Clients List */
        .clients-list { display: flex; flex-direction: column; gap: 8px; }
        
        .client-card {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: #1a1a1a;
          border-radius: 10px;
          cursor: pointer;
        }
        
        .client-card:hover { background: #1a1a1a; }
        
        .client-avatar {
          width: 40px;
          height: 40px;
          border-radius: 10px;
          background: #333;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
          font-size: 14px;
        }
        
        .client-avatar.large { width: 56px; height: 56px; font-size: 18px; }
        
        .client-info { flex: 1; }
        .client-info h4 { font-size: 14px; font-weight: 600; margin-bottom: 2px; color: #f1f5f9; }
        .client-info p { font-size: 12px; color: #888; }
        .backup-count { color: #666 !important; font-style: italic; }
        
        /* Client View */
        .client-view { padding: 20px; max-width: 600px; margin: 0 auto; }
        
        .client-header {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          padding: 24px;
          background: #111;
          border-radius: 16px;
          border: 1px solid #222;
        }
        
        .client-header h1 { font-size: 24px; color: #f1f5f9; }
        .client-header p { font-size: 14px; color: #888; }
        
        .slot-offers { margin-bottom: 24px; }
        
        .offer-banner {
          background: linear-gradient(135deg, rgba(34, 197, 94, 0.15), rgba(34, 197, 94, 0.05));
          border: 1px solid rgba(34, 197, 94, 0.3);
          border-radius: 16px;
          padding: 20px;
          display: flex;
          gap: 16px;
          align-items: center;
        }
        
        .offer-icon { font-size: 32px; }
        .offer-content { flex: 1; }
        .offer-content h3 { font-size: 18px; margin-bottom: 4px; }
        .offer-content p { font-size: 14px; color: #aaa; }
        .offer-expires { color: #EAB308 !important; font-size: 12px !important; margin-top: 8px; }
        
        .offer-actions { display: flex; flex-direction: column; gap: 8px; }
        
        .btn-book {
          padding: 12px 20px;
          border-radius: 10px;
          border: none;
          background: #22C55E;
          color: #000;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
        }
        
        .btn-book:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(34, 197, 94, 0.3); }
        
        .btn-pass {
          padding: 10px 20px;
          border-radius: 10px;
          border: 1px solid #333;
          background: transparent;
          color: #888;
          font-size: 13px;
          cursor: pointer;
          font-family: inherit;
        }
        
        /* Client Sections */
        .client-sections { display: flex; flex-direction: column; gap: 20px; }
        
        .client-section {
          background: #111;
          border-radius: 16px;
          padding: 20px;
          border: 1px solid #222;
        }
        
        .client-section h2 { font-size: 16px; font-weight: 600; margin-bottom: 4px; }
        .section-desc { font-size: 13px; color: #888; margin-bottom: 16px; }
        
        .sessions-list { display: flex; flex-direction: column; gap: 10px; }
        
        .session-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          background: #1a1a1a;
          border-radius: 12px;
        }
        
        .session-item.covered { border: 1px solid rgba(34, 197, 94, 0.3); }
        .session-item.needs-coverage { border: 1px solid rgba(234, 179, 8, 0.3); background: rgba(234, 179, 8, 0.05); }
        
        .session-date { text-align: center; min-width: 80px; }
        .session-day { font-size: 14px; font-weight: 600; }
        .session-item .session-time { font-size: 12px; color: #888; }
        
        .session-details { flex: 1; }
        .session-trainer { font-size: 14px; font-weight: 500; }
        .covering-for { font-size: 12px; color: #888; font-weight: 400; }
        .session-status-text { display: block; font-size: 12px; color: #EAB308; margin-top: 4px; }
        
        .btn-cancel {
          padding: 8px 16px;
          border-radius: 8px;
          border: 1px solid rgba(220, 38, 38, 0.4);
          background: transparent;
          color: #DC2626;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
        }
        
        .btn-cancel:hover { background: rgba(220, 38, 38, 0.2); }
        
        .btn-edit-availability {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 16px;
          border-radius: 10px;
          border: 1px solid #333;
          background: #1a1a1a;
          color: #fff;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          margin-bottom: 16px;
        }
        
        .btn-edit-availability:hover { background: #252525; }
        
        .backup-slots { display: flex; flex-wrap: wrap; gap: 8px; }
        
        .backup-slot {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 8px 12px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid #333;
          border-radius: 8px;
          font-size: 13px;
          color: #aaa;
        }
        
        .no-backup { color: #666; font-size: 13px; }
        
        .trainer-info-card {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          background: #1a1a1a;
          border-radius: 12px;
          border: 2px solid;
        }
        
        .trainer-details h3 { font-size: 16px; margin-bottom: 4px; }
        .trainer-details p { display: flex; align-items: center; gap: 6px; font-size: 13px; color: #888; }
        
        /* Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.9);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          padding: 20px;
        }
        
        .modal {
          background: #111;
          border-radius: 20px;
          width: 100%;
          max-width: 480px;
          max-height: 90vh;
          overflow-y: auto;
          border: 1px solid #222;
        }
        
        .modal:has(.time-off-modal) {
          max-width: 520px;
        }
        
        .modal-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 20px;
          border-bottom: 1px solid #222;
        }
        
        .modal-header h2 { font-size: 18px; font-weight: 600; }
        
        .modal-close {
          width: 36px;
          height: 36px;
          border-radius: 10px;
          border: none;
          background: #1a1a1a;
          color: #888;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .modal-close:hover { background: #252525; color: #fff; }
        
        .modal-body { padding: 20px; }
        
        .select-item {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px;
          background: #1a1a1a;
          border-radius: 12px;
          margin-bottom: 8px;
          cursor: pointer;
        }
        
        .select-item:hover { background: #1a1a1a; }
        .select-item span { flex: 1; font-weight: 500; }
        .select-item small { display: block; font-size: 12px; font-weight: 400; }
        
        /* Form Elements */
        .form-group { margin-bottom: 16px; }
        .form-group label { display: block; font-size: 13px; font-weight: 500; margin-bottom: 8px; color: #888; }
        
        .form-group input, .form-group select {
          width: 100%;
          padding: 12px 16px;
          border-radius: 10px;
          border: 1px solid #333;
          background: #1a1a1a;
          color: #fff;
          font-size: 14px;
          font-family: inherit;
        }
        
        .form-group input:focus, .form-group select:focus { outline: none; border-color: #DC2626; }
        
        .checkbox-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
        
        .checkbox-item {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px;
          background: #1a1a1a;
          border-radius: 8px;
          cursor: pointer;
          font-size: 12px;
          border: 1px solid transparent;
        }
        
        .checkbox-item:hover { border-color: #333; }
        .checkbox-item.selected { background: rgba(255, 255, 255, 0.1); border-color: #fff; }
        .checkbox-item input { display: none; }
        
        .btn-primary {
          width: 100%;
          padding: 14px 20px;
          border-radius: 12px;
          border: none;
          background: linear-gradient(135deg, #DC2626, #EF4444);
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          margin-top: 8px;
        }
        
        .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 4px 20px rgba(220, 38, 38, 0.4); }
        
        .btn-secondary {
          width: 100%;
          padding: 14px 20px;
          border-radius: 12px;
          border: 1px solid #333;
          background: transparent;
          color: #888;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          margin-top: 8px;
        }
        
        .btn-secondary:hover { background: #1a1a1a; }
        
        .btn-danger {
          width: 100%;
          padding: 14px 20px;
          border-radius: 12px;
          border: none;
          background: #DC2626;
          color: #fff;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          font-family: inherit;
          margin-top: 8px;
        }
        
        /* Enhanced Time-Off Modal */
        .time-off-modal {
          max-height: 70vh;
          overflow-y: auto;
        }
        
        .emergency-banner {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(220, 38, 38, 0.15);
          border: 1px solid rgba(220, 38, 38, 0.3);
          border-radius: 10px;
          padding: 12px 16px;
          margin-bottom: 20px;
          color: #f87171;
          font-size: 13px;
        }
        
        .time-off-section {
          margin-bottom: 24px;
        }
        
        .section-label {
          display: block;
          font-size: 13px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: #94a3b8;
          margin-bottom: 12px;
        }
        
        .section-hint {
          font-size: 12px;
          color: #64748b;
          margin-bottom: 12px;
        }
        
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 16px;
        }
        
        .calendar-month-year {
          font-size: 16px;
          font-weight: 600;
          color: #f1f5f9;
        }
        
        .calendar-nav {
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 8px;
          padding: 6px;
          color: #94a3b8;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.15s;
        }
        
        .calendar-nav:hover {
          background: #141414;
          color: #f1f5f9;
        }
        
        .calendar-weekdays {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
          margin-bottom: 8px;
        }
        
        .calendar-weekday {
          text-align: center;
          font-size: 11px;
          font-weight: 600;
          color: #64748b;
          text-transform: uppercase;
          padding: 8px 0;
        }
        
        .calendar-grid-monthly {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 4px;
        }
        
        .calendar-day-monthly {
          aspect-ratio: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: #141414;
          position: relative;
          transition: all 0.15s;
        }
        
        .calendar-day-monthly .calendar-day-num {
          font-size: 14px;
          font-weight: 500;
          color: #f1f5f9;
        }
        
        .calendar-day-monthly.other-month {
          opacity: 0.3;
        }
        
        .calendar-day-monthly.past {
          opacity: 0.4;
        }
        
        .calendar-day-monthly.past .calendar-day-num {
          color: #64748b;
        }
        
        .calendar-day-monthly.clickable {
          cursor: pointer;
        }
        
        .calendar-day-monthly.clickable:hover {
          background: #1a1a1a;
        }
        
        .calendar-day-monthly.today {
          border: 1px solid rgba(96, 165, 250, 0.5);
        }
        
        .calendar-day-monthly.selected {
          background: rgba(239, 68, 68, 0.25);
          border: 1px solid #ef4444;
        }
        
        .calendar-day-monthly.selected .calendar-day-num {
          color: #fff;
        }
        
        .calendar-day-monthly .calendar-dot {
          position: absolute;
          bottom: 6px;
          width: 5px;
          height: 5px;
          background: #4ade80;
          border-radius: 50%;
        }
        
        .calendar-day-monthly.selected .calendar-dot {
          background: #ef4444;
        }
        
        .calendar-hint {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-top: 12px;
          font-size: 12px;
          color: #64748b;
        }
        
        .calendar-dot-legend {
          width: 6px;
          height: 6px;
          background: #4ade80;
          border-radius: 50%;
        }
        
        .session-date-group {
          margin-bottom: 16px;
        }
        
        .session-date-header {
          font-size: 13px;
          font-weight: 600;
          color: #f1f5f9;
          margin-bottom: 10px;
          padding-bottom: 8px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        .session-assignment-card {
          background: #111111;
          border-radius: 12px;
          padding: 14px;
          margin-bottom: 10px;
          border: 1px solid rgba(255, 255, 255, 0.06);
        }
        
        .session-assignment-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          color: #94a3b8;
        }
        
        .session-time {
          font-weight: 600;
          color: #f1f5f9;
        }
        
        .session-assignment-header .session-client-name {
          margin-left: auto;
          font-size: 13px;
          color: #f1f5f9;
        }
        
        .trainer-chips {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
        }
        
        .trainer-chip, .trainer-chip-all {
          padding: 8px 14px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          background: transparent;
          color: #94a3b8;
          font-size: 13px;
          font-weight: 500;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.15s;
        }
        
        .trainer-chip:hover, .trainer-chip-all:hover {
          border-color: rgba(255, 255, 255, 0.12);
          background: #141414;
        }
        
        .trainer-chip.active {
          background: rgba(74, 222, 128, 0.15);
          border-color: #4ade80;
          color: #4ade80;
        }
        
        .trainer-chip-all.active {
          background: rgba(96, 165, 250, 0.15);
          border-color: #60a5fa;
          color: #60a5fa;
        }
        
        .no-trainers-warning {
          font-size: 12px;
          color: #fbbf24;
          margin-top: 10px;
        }
        
        .empty-sessions-message {
          text-align: center;
          padding: 30px;
          color: #64748b;
        }
        
        .time-off-actions {
          display: flex;
          gap: 12px;
          margin-top: 20px;
          padding-top: 16px;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
        }
        
        .time-off-actions button {
          flex: 1;
          margin: 0;
        }
        
        .time-off-actions .btn-primary:disabled,
        .time-off-actions .btn-danger:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }
        
        .late-warning {
          background: rgba(234, 179, 8, 0.15);
          border: 1px solid rgba(234, 179, 8, 0.3);
          border-radius: 12px;
          padding: 16px;
          margin-bottom: 16px;
        }
        
        .late-warning h3 { display: flex; align-items: center; gap: 8px; font-size: 14px; color: #EAB308; margin-bottom: 8px; }
        .late-warning p { font-size: 13px; color: #aaa; }
        
        .medical-option { margin-top: 16px; }
        
        .medical-option label {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 14px;
          background: #1a1a1a;
          border-radius: 10px;
          cursor: pointer;
          font-size: 14px;
        }
        
        .medical-option input[type="checkbox"] { width: 20px; height: 20px; accent-color: #fff; }
        
        /* Responsive */
        @media (max-width: 768px) {
          .nav-bar {
            padding: 12px 16px;
            flex-wrap: wrap;
            gap: 12px;
          }
          
          .nav-brand { gap: 10px; }
          .nav-logo { width: 36px; height: 36px; }
          .nav-title { font-size: 16px; }
          .nav-subtitle { font-size: 10px; }
          
          .nav-tabs {
            order: 3;
            width: 100%;
            justify-content: center;
            padding: 3px;
            gap: 2px;
          }
          
          .nav-tab {
            padding: 8px 12px;
            font-size: 12px;
            flex: 1;
            justify-content: center;
          }
          
          .nav-notifications { padding: 6px; }
          
          .admin-view { padding: 16px; }
          .admin-header h1 { font-size: 22px; }
          .admin-header p { font-size: 13px; }
          
          .admin-grid { grid-template-columns: 1fr; gap: 16px; }
          .admin-grid-equal { grid-template-columns: 1fr; gap: 16px; }
          
          .trainer-cards { grid-template-columns: 1fr; }
          .trainer-cards-row { grid-template-columns: 1fr; gap: 12px; }
          
          .trainer-card { padding: 14px; }
          .trainer-card-header { margin-bottom: 10px; }
          .trainer-avatar { width: 36px; height: 36px; font-size: 14px; }
          .trainer-card h3 { font-size: 14px; }
          
          .admin-section { padding: 16px; border-radius: 12px; }
          .admin-section h2 { font-size: 14px; margin-bottom: 14px; }
          .admin-section.full-width { margin-bottom: 16px; }
          
          .admin-section-scroll { 
            padding: 16px; 
            border-radius: 12px;
            min-height: 200px;
            max-height: 280px;
          }
          .admin-section-scroll h2 { font-size: 14px; margin-bottom: 14px; }
          
          .coverage-item { padding: 12px; flex-direction: column; align-items: flex-start; gap: 10px; }
          .coverage-item-right { width: 100%; }
          .coverage-needs-badge { width: 100%; text-align: center; }
          
          .trainer-sections { grid-template-columns: 1fr; }
          .trainer-header { flex-direction: column; text-align: center; gap: 16px; padding: 16px; }
          .trainer-info { flex-direction: column; }
          .trainer-avatar.large { width: 48px; height: 48px; font-size: 18px; }
          
          .btn-action { margin: 8px 0 0 0; width: 100%; justify-content: center; }
          
          .cancellations-section { padding: 16px; }
          .trainer-cancellation-card { flex-direction: column; align-items: flex-start; gap: 8px; padding: 12px; }
          .cancellation-left { flex-wrap: wrap; }
          .cancellation-right { width: 100%; }
          
          .coverage-card { flex-direction: column; align-items: stretch; }
          .coverage-actions { margin-top: 12px; }
          
          .checkbox-grid { grid-template-columns: repeat(2, 1fr); }
          
          .client-header { flex-direction: column; text-align: center; padding: 16px; }
          .client-info { flex-direction: column; }
          
          .schedule-grid { gap: 4px; }
          .schedule-day { font-size: 11px; padding: 6px 4px; }
          .time-label { font-size: 10px; padding: 4px 2px; }
          .schedule-cell { padding: 4px; min-height: 32px; font-size: 10px; }
          
          .modal { margin: 10px; max-height: 90vh; }
          .modal-body { padding: 16px; }
          .modal-actions { padding: 16px; }
          
          .calendar-grid-monthly { gap: 4px; }
          .calendar-day-monthly { padding: 8px 4px; font-size: 12px; }
        }
        
        @media (max-width: 480px) {
          .nav-tabs { padding: 2px; }
          .nav-tab { padding: 6px 8px; font-size: 11px; }
          
          .trainer-cards-row { grid-template-columns: 1fr; }
          
          .trainer-card-stats { gap: 12px; font-size: 12px; }
          
          .checkbox-grid { grid-template-columns: 1fr; }
        }
      `}</style>
      
      {renderNavBar()}
      {currentView === 'admin' && renderAdminView()}
      {currentView === 'trainer' && currentUserId && renderTrainerView()}
      {currentView === 'client' && currentUserId && renderClientView()}
      {renderModals()}
    </div>
  );
}

// ============================================================================
// MODAL COMPONENTS
// ============================================================================

function AddClientModal({ trainerId, onAdd, onClose, trainer }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [schedule, setSchedule] = useState([]);
  
  const availableSlots = trainer?.workingHours || [];
  
  const toggleSlot = (slot) => {
    setSchedule(prev => prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]);
  };
  
  const handleSubmit = () => {
    if (!name || schedule.length === 0) return;
    onAdd(trainerId, { name, phone, recurringSchedule: schedule });
    onClose();
  };
  
  return (
    <>
      <div className="modal-header">
        <h2>Add New Client</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <div className="form-group">
          <label>Client Name</label>
          <input type="text" placeholder="Enter full name" value={name} onChange={e => setName(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Phone Number</label>
          <input type="tel" placeholder="555-0000" value={phone} onChange={e => setPhone(e.target.value)} />
        </div>
        <div className="form-group">
          <label>Recurring Schedule</label>
          <div className="checkbox-grid">
            {availableSlots.slice(0, 12).map(slot => (
              <div key={slot} className={`checkbox-item ${schedule.includes(slot) ? 'selected' : ''}`} onClick={() => toggleSlot(slot)}>
                {slot.replace('-', ' ')}
              </div>
            ))}
          </div>
        </div>
        <button className="btn-primary" onClick={handleSubmit}><UserPlus size={16} style={{ marginRight: 8 }} />Add Client</button>
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </>
  );
}

function CancelSessionModal({ session, isLate, client, onCancel, onClose }) {
  const [isMedical, setIsMedical] = useState(false);
  const [cancelled, setCancelled] = useState(false);
  const [result, setResult] = useState(null);
  
  const handleCancel = () => {
    // Get the result from onCancel
    const cancelResult = onCancel(session.id, isLate ? 'late' : 'standard', isMedical);
    setResult(cancelResult);
    setCancelled(true);
  };
  
  if (cancelled) {
    return (
      <>
        <div className="modal-header">
          <h2>Session Cancelled</h2>
          <button className="modal-close" onClick={onClose}><X size={20} /></button>
        </div>
        <div className="modal-body">
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ width: 60, height: 60, borderRadius: '50%', background: 'rgba(34, 197, 94, 0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
              <Check size={30} style={{ color: '#22C55E' }} />
            </div>
            <h3 style={{ marginBottom: 8 }}>{session.dayTime} Cancelled</h3>
            {result?.backupMatch ? (
              <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 16, marginTop: 16, textAlign: 'left' }}>
                <p style={{ color: '#22C55E', fontWeight: 600, marginBottom: 8 }}>✓ Backup match found!</p>
                <p style={{ color: '#aaa', fontSize: 14 }}>
                  Slot offer sent to <strong style={{ color: '#fff' }}>{result.backupMatch}</strong>
                </p>
                <p style={{ color: '#888', fontSize: 12, marginTop: 8 }}>
                  They have 2 hours to respond. If they accept, the slot will be filled.
                </p>
              </div>
            ) : (
              <p style={{ color: '#888', marginTop: 8 }}>No backup match found. Slot is now open.</p>
            )}
          </div>
          <button className="btn-secondary" onClick={onClose}>Done</button>
        </div>
      </>
    );
  }
  
  return (
    <>
      <div className="modal-header">
        <h2>Cancel Session</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <div style={{ marginBottom: 16, padding: 16, background: '#1a1a1a', borderRadius: 12 }}>
          <strong>{session.dayTime}</strong>
          <p style={{ color: '#888', fontSize: 13, marginTop: 4 }}>{client?.name}</p>
        </div>
        
        {isLate ? (
          <>
            <div className="late-warning">
              <h3><AlertTriangle size={16} /> Late Cancellation</h3>
              <p>This session is less than 24 hours away. You will be charged unless this is a medical emergency.</p>
            </div>
            <div className="medical-option">
              <label>
                <input type="checkbox" checked={isMedical} onChange={e => setIsMedical(e.target.checked)} />
                This is a medical emergency
              </label>
            </div>
          </>
        ) : (
          <p style={{ color: '#22C55E', fontSize: 14, marginBottom: 16 }}>✓ No charge — more than 24 hours notice</p>
        )}
        
        <button className="btn-danger" onClick={handleCancel}>{isLate && !isMedical ? 'Cancel & Accept Charge' : 'Cancel Session'}</button>
        <button className="btn-secondary" onClick={onClose}>Keep Session</button>
      </div>
    </>
  );
}

function EditBackupModal({ client, trainer, onSave, onClose }) {
  const [availability, setAvailability] = useState(client?.backupAvailability || []);
  
  const availableSlots = trainer?.workingHours?.filter(slot => !client?.recurringSchedule?.includes(slot)) || [];
  
  const toggleSlot = (slot) => {
    setAvailability(prev => prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]);
  };
  
  const handleSave = () => {
    onSave(client.id, availability);
    onClose();
  };
  
  return (
    <>
      <div className="modal-header">
        <h2>Backup Availability</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <p style={{ color: '#888', fontSize: 13, marginBottom: 16 }}>Select times you could train if a slot opens up with {trainer?.name}</p>
        <div className="checkbox-grid">
          {availableSlots.map(slot => (
            <div key={slot} className={`checkbox-item ${availability.includes(slot) ? 'selected' : ''}`} onClick={() => toggleSlot(slot)}>
              {slot.replace('-', ' ')}
            </div>
          ))}
        </div>
        {availableSlots.length === 0 && <p style={{ color: '#666', textAlign: 'center', padding: 20 }}>No additional slots available</p>}
        <button className="btn-primary" onClick={handleSave}>Save Availability</button>
        <button className="btn-secondary" onClick={onClose}>Cancel</button>
      </div>
    </>
  );
}

function TimeOffModal({ trainer, sessions, trainers, clients, onRequest, onClose, isEmergency }) {
  const [selectedDates, setSelectedDates] = useState([]);
  const [sessionAssignments, setSessionAssignments] = useState({});
  const [currentMonth, setCurrentMonth] = useState(new Date());
  
  // Get client by ID
  const getClient = (clientId) => clients.find(c => c.id === clientId);
  
  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  
  // Generate calendar days for current month view
  const generateMonthCalendar = () => {
    const year = currentMonth.getFullYear();
    const month = currentMonth.getMonth();
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // First day of the month
    const firstDay = new Date(year, month, 1);
    // Last day of the month
    const lastDay = new Date(year, month + 1, 0);
    
    // Start from the Sunday of the week containing the first day
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - startDate.getDay());
    
    // End on the Saturday of the week containing the last day
    const endDate = new Date(lastDay);
    endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));
    
    const days = [];
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const isCurrentMonth = currentDate.getMonth() === month;
      const isPast = currentDate < today;
      const isToday = currentDate.getTime() === today.getTime();
      
      days.push({
        date: new Date(currentDate),
        dateStr,
        dayName: dayNames[currentDate.getDay()],
        dayNum: currentDate.getDate(),
        isCurrentMonth,
        isPast,
        isToday
      });
      
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };
  
  const calendarDays = generateMonthCalendar();
  
  // Navigate months
  const goToPrevMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() - 1, 1));
  };
  
  const goToNextMonth = () => {
    setCurrentMonth(prev => new Date(prev.getFullYear(), prev.getMonth() + 1, 1));
  };
  
  // Check if a date has sessions
  const dateHasSessions = (dayName) => {
    return sessions.some(s => s.dayTime.startsWith(dayName));
  };
  
  // Get sessions for selected dates
  const getSessionsForDates = () => {
    if (selectedDates.length === 0) return [];
    
    return selectedDates.flatMap(dateStr => {
      const dateObj = calendarDays.find(d => d.dateStr === dateStr);
      if (!dateObj) return [];
      
      return sessions
        .filter(s => s.dayTime.startsWith(dateObj.dayName))
        .map(s => ({
          ...s,
          date: dateStr,
          displayDate: `${dateObj.dayName}, ${monthNames[dateObj.date.getMonth()]} ${dateObj.dayNum}`
        }));
    });
  };
  
  const affectedSessions = getSessionsForDates();
  
  // Get other trainers (not the requesting trainer)
  const otherTrainers = trainers.filter(t => t.id !== trainer.id);
  
  // Toggle date selection
  const toggleDate = (dateStr, dayName, isPast) => {
    if (isPast) return;
    if (!dateHasSessions(dayName)) return;
    
    setSelectedDates(prev => {
      if (prev.includes(dateStr)) {
        return prev.filter(d => d !== dateStr);
      } else {
        return [...prev, dateStr];
      }
    });
  };
  
  // Toggle trainer for a session
  const toggleTrainerForSession = (sessionId, trainerId) => {
    setSessionAssignments(prev => {
      const current = prev[sessionId] || otherTrainers.map(t => t.id);
      const updated = current.includes(trainerId)
        ? current.filter(id => id !== trainerId)
        : [...current, trainerId];
      return { ...prev, [sessionId]: updated };
    });
  };
  
  // Get allowed trainers for a session (default to all)
  const getAllowedTrainers = (sessionId) => {
    return sessionAssignments[sessionId] || otherTrainers.map(t => t.id);
  };
  
  // Select/deselect all trainers for a session
  const toggleAllTrainers = (sessionId) => {
    const current = getAllowedTrainers(sessionId);
    if (current.length === otherTrainers.length) {
      setSessionAssignments(prev => ({ ...prev, [sessionId]: [] }));
    } else {
      setSessionAssignments(prev => ({ ...prev, [sessionId]: otherTrainers.map(t => t.id) }));
    }
  };
  
  // Submit handler
  const handleSubmit = () => {
    const requestData = affectedSessions.map(session => ({
      sessionId: session.id,
      date: session.date,
      dayTime: session.dayTime,
      clientId: session.clientId,
      allowedTrainerIds: getAllowedTrainers(session.id)
    }));
    onRequest(requestData);
  };
  
  // Group sessions by date for display
  const sessionsByDate = {};
  affectedSessions.forEach(session => {
    if (!sessionsByDate[session.displayDate]) {
      sessionsByDate[session.displayDate] = [];
    }
    sessionsByDate[session.displayDate].push(session);
  });
  
  // Check if any sessions have no trainers assigned
  const hasUnassignedSessions = affectedSessions.some(s => getAllowedTrainers(s.id).length === 0);
  
  return (
    <>
      <div className="modal-header">
        <h2>{isEmergency ? '🚨 Emergency Callout' : 'Request Time Off'}</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body time-off-modal">
        {isEmergency && (
          <div className="emergency-banner">
            <AlertTriangle size={16} />
            <span>Emergency — coverage requests will be marked urgent</span>
          </div>
        )}
        
        <div className="time-off-section">
          <label className="section-label">Select Date(s)</label>
          
          <div className="calendar-header">
            <button className="calendar-nav" onClick={goToPrevMonth}>
              <ChevronLeft size={20} />
            </button>
            <span className="calendar-month-year">
              {monthNames[currentMonth.getMonth()]} {currentMonth.getFullYear()}
            </span>
            <button className="calendar-nav" onClick={goToNextMonth}>
              <ChevronRight size={20} />
            </button>
          </div>
          
          <div className="calendar-weekdays">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} className="calendar-weekday">{day}</div>
            ))}
          </div>
          
          <div className="calendar-grid-monthly">
            {calendarDays.map(d => {
              const hasSessions = dateHasSessions(d.dayName);
              const isSelected = selectedDates.includes(d.dateStr);
              const isClickable = !d.isPast && hasSessions && d.isCurrentMonth;
              
              return (
                <div
                  key={d.dateStr}
                  className={`calendar-day-monthly 
                    ${isSelected ? 'selected' : ''} 
                    ${d.isCurrentMonth ? '' : 'other-month'} 
                    ${d.isPast ? 'past' : ''} 
                    ${d.isToday ? 'today' : ''}
                    ${isClickable ? 'clickable' : ''}
                  `}
                  onClick={() => d.isCurrentMonth && toggleDate(d.dateStr, d.dayName, d.isPast)}
                >
                  <span className="calendar-day-num">{d.dayNum}</span>
                  {hasSessions && d.isCurrentMonth && !d.isPast && <span className="calendar-dot"></span>}
                </div>
              );
            })}
          </div>
          
          <p className="calendar-hint">
            <span className="calendar-dot-legend"></span> Days with sessions
          </p>
        </div>
        
        {affectedSessions.length > 0 && (
          <div className="time-off-section">
            <label className="section-label">Sessions & Coverage Assignment</label>
            <p className="section-hint">Select which trainers can cover each session</p>
            
            {Object.entries(sessionsByDate).map(([dateDisplay, dateSessions]) => (
              <div key={dateDisplay} className="session-date-group">
                <h4 className="session-date-header">{dateDisplay}</h4>
                {dateSessions.map(session => {
                  const allowedIds = getAllowedTrainers(session.id);
                  const client = getClient(session.clientId);
                  const [, time] = session.dayTime.split('-');
                  
                  return (
                    <div key={session.id} className="session-assignment-card">
                      <div className="session-assignment-header">
                        <Clock size={14} />
                        <span className="session-time">{time}</span>
                        <span className="session-client-name">{client?.name || 'Unknown Client'}</span>
                      </div>
                      <div className="trainer-chips">
                        <button 
                          className={`trainer-chip-all ${allowedIds.length === otherTrainers.length ? 'active' : ''}`}
                          onClick={() => toggleAllTrainers(session.id)}
                        >
                          All
                        </button>
                        {otherTrainers.map(t => (
                          <button
                            key={t.id}
                            className={`trainer-chip ${allowedIds.includes(t.id) ? 'active' : ''}`}
                            onClick={() => toggleTrainerForSession(session.id, t.id)}
                          >
                            {t.name}
                          </button>
                        ))}
                      </div>
                      {allowedIds.length === 0 && (
                        <p className="no-trainers-warning">⚠ No trainers selected — no one will see this request</p>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}
        
        {selectedDates.length > 0 && affectedSessions.length === 0 && (
          <div className="empty-sessions-message">
            <p>No sessions scheduled on the selected date(s)</p>
          </div>
        )}
        
        <div className="time-off-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button 
            className={isEmergency ? 'btn-danger' : 'btn-primary'} 
            onClick={handleSubmit} 
            disabled={affectedSessions.length === 0 || hasUnassignedSessions}
          >
            {isEmergency ? 'Submit Emergency' : 'Submit Request'}
            {affectedSessions.length > 0 && ` (${affectedSessions.length})`}
          </button>
        </div>
      </div>
    </>
  );
}

function SessionDetailModal({ session, client, trainer, coveringTrainer, onCancel, onClose }) {
  const [day, time] = session.dayTime.split('-');
  
  return (
    <>
      <div className="modal-header">
        <h2>Session Details</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div className="client-avatar large" style={{ margin: '0 auto 12px' }}>{client?.name.split(' ').map(n => n[0]).join('')}</div>
          <h3>{client?.name}</h3>
          <p style={{ color: '#888' }}>{client?.phone}</p>
        </div>
        <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: '#888' }}>Day</span>
            <strong>{day}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: '#888' }}>Time</span>
            <strong>{time}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
            <span style={{ color: '#888' }}>Status</span>
            <strong style={{ color: session.status === 'scheduled' ? '#22C55E' : session.status === 'covered' ? '#22C55E' : '#EAB308' }}>
              {session.status === 'covered' ? `Covered by ${coveringTrainer?.name}` : session.status.charAt(0).toUpperCase() + session.status.slice(1).replace('-', ' ')}
            </strong>
          </div>
        </div>
        {session.status === 'scheduled' && (
          <button className="btn-danger" onClick={() => { onCancel(session.id, 'standard', false); onClose(); }}>Cancel Session</button>
        )}
        <button className="btn-secondary" onClick={onClose}>Close</button>
      </div>
    </>
  );
}

function ClientDetailModal({ client, trainer, sessions, onClose }) {
  const activeSessions = sessions.filter(s => s.status !== 'cancelled');
  
  return (
    <>
      <div className="modal-header">
        <h2>Client Details</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <div className="client-avatar large" style={{ margin: '0 auto 12px' }}>{client?.name.split(' ').map(n => n[0]).join('')}</div>
          <h3>{client?.name}</h3>
          <p style={{ color: '#888' }}>{client?.phone}</p>
        </div>
        <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <h4 style={{ marginBottom: 12, fontSize: 14 }}>Recurring Schedule</h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {client?.recurringSchedule.map(slot => (
              <span key={slot} style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '6px 12px', borderRadius: 6, fontSize: 12 }}>{slot}</span>
            ))}
          </div>
        </div>
        <div style={{ background: '#1a1a1a', borderRadius: 12, padding: 16, marginBottom: 16 }}>
          <h4 style={{ marginBottom: 12, fontSize: 14 }}>Backup Availability</h4>
          {client?.backupAvailability.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {client?.backupAvailability.map(slot => (
                <span key={slot} style={{ background: 'rgba(34, 197, 94, 0.2)', color: '#22C55E', padding: '6px 12px', borderRadius: 6, fontSize: 12 }}>{slot}</span>
              ))}
            </div>
          ) : (
            <p style={{ color: '#666', fontSize: 13 }}>No backup availability set</p>
          )}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: 13 }}>
          <span>Sessions this week:</span>
          <strong style={{ color: '#fff' }}>{activeSessions.length}</strong>
        </div>
        <button className="btn-secondary" onClick={onClose}>Close</button>
      </div>
    </>
  );
}

function AddSessionModal({ dayTime, day, time, trainer, clients, onAdd, onClose }) {
  const [selectedClientId, setSelectedClientId] = React.useState('');
  
  return (
    <>
      <div className="modal-header">
        <h2>Add Session</h2>
        <button className="modal-close" onClick={onClose}><X size={20} /></button>
      </div>
      <div className="modal-body">
        <div className="add-session-time">
          <Calendar size={18} />
          <span>{day}</span>
          <span className="add-session-time-divider">·</span>
          <Clock size={18} />
          <span>{time}</span>
        </div>
        
        <div className="form-group">
          <label>Select Client</label>
          <select 
            value={selectedClientId} 
            onChange={(e) => setSelectedClientId(e.target.value)}
            className="form-select"
          >
            <option value="">Choose a client...</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>{client.name}</option>
            ))}
          </select>
        </div>
        
        {clients.length === 0 && (
          <p style={{ color: '#64748b', fontSize: 13, textAlign: 'center', padding: '20px 0' }}>
            You don't have any clients yet.
          </p>
        )}
        
        <div className="modal-actions">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button 
            className="btn-primary" 
            onClick={() => onAdd(parseInt(selectedClientId))}
            disabled={!selectedClientId}
          >
            Add Session
          </button>
        </div>
      </div>
    </>
  );
}
