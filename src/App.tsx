import React, { useState, useEffect } from 'react';
import { 
  Shield, Search, PlusCircle, Package, UserCheck, Settings, Bell, 
  LogOut, CheckCircle2, XCircle, Clock, AlertTriangle, FileText, 
  ChevronRight, MapPin, Tag, Calendar, User, Lock, Eye, EyeOff,
  BarChart2, Trash2, Check, RefreshCw, ArrowRight, Filter, Info, Smartphone
} from 'lucide-react';
import { supabase } from './lib/supabase';

// ==========================================
// INITIAL SAMPLE DATA & DEMO ACCOUNTS
// ==========================================
const INITIAL_USERS = [
  { id: 'u1', name: 'Alex Johnson (Student)', email: 'student@university.edu', role: 'student', dept: 'B.Tech CSE' },
  { id: 'u2', name: 'Officer Robert Vance (Security)', email: 'security@university.edu', role: 'security', dept: 'Campus Security' },
  { id: 'u3', name: 'Dr. Evelyn Reed (Campus Admin)', email: 'admin@university.edu', role: 'campus_admin', dept: 'Student Affairs' },
  { id: 'u4', name: 'System Root (SysAdmin)', email: 'sysadmin@university.edu', role: 'sys_admin', dept: 'IT Services' },
];

const INITIAL_CATEGORIES = [
  'Mobile Phones', 'Laptops and Electronics', 'ID Cards', 'Wallets and Money', 
  'Books and Stationery', 'Bags', 'Keys', 'Clothing', 'Jewellery', 'Other Items'
];

const INITIAL_LOCATIONS = [
  'Academic Block A', 'Academic Block B', 'Central Library', 'Main Cafeteria', 
  'University Hostel 1', 'Main Auditorium', 'Sports Complex', 'Parking Area', 'Computer Laboratories', 'Other'
];

const INITIAL_ITEMS = [
  {
    id: 'LF-2026-001',
    type: 'found',
    name: 'Black Insulated Water Bottle',
    category: 'Other Items',
    description: 'Matte black hydro flask with a university sticker on the cap.',
    privateDesc: 'Has initials AJ scratched on the bottom rubber ring.',
    date: '2026-06-10',
    location: 'Central Library',
    color: 'Black',
    status: 'In Custody',
    custodyLocation: 'Library Security Desk',
    staffInCharge: 'Officer Robert Vance',
    daysUnclaimed: 5,
    retentionDeadline: '2026-07-10',
    photoUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=400&q=80',
    reporter: 'Library Staff'
  },
  {
    id: 'LF-2026-002',
    type: 'found',
    name: 'Spiral Notebook (Data Structures)',
    category: 'Books and Stationery',
    description: 'Blue spiral notebook with handwritten C++ notes and algorithms.',
    privateDesc: 'Page 14 has a drawing of a binary tree.',
    date: '2026-06-11',
    location: 'Academic Block A',
    color: 'Blue',
    status: 'Awaiting Claim',
    custodyLocation: 'Block A Security Office',
    staffInCharge: 'Officer Robert Vance',
    daysUnclaimed: 4,
    retentionDeadline: '2026-07-11',
    photoUrl: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=400&q=80',
    reporter: 'Prof. Sharma'
  },
  {
    id: 'LF-2026-003',
    type: 'found',
    name: 'Brass Key Ring with 3 Keys',
    category: 'Keys',
    description: 'Key ring with a red lanyard and hostel room key.',
    privateDesc: 'Hostel room number 402 tag attached.',
    date: '2026-06-12',
    location: 'University Hostel 1',
    color: 'Red/Brass',
    status: 'In Custody',
    custodyLocation: 'Hostel Main Gate',
    staffInCharge: 'Officer Robert Vance',
    daysUnclaimed: 3,
    retentionDeadline: '2026-07-12',
    photoUrl: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=400&q=80',
    reporter: 'Hostel Warden'
  },
  {
    id: 'LF-2026-004',
    type: 'found',
    name: '65W USB-C Laptop Charger',
    category: 'Laptops and Electronics',
    description: 'White power brick and braided cable for Dell/Lenovo laptops.',
    privateDesc: 'Small black ink smudge on the adapter label.',
    date: '2026-06-08',
    location: 'Computer Laboratories',
    color: 'White',
    status: 'In Custody',
    custodyLocation: 'Lab Tech Office',
    staffInCharge: 'Officer Robert Vance',
    daysUnclaimed: 7,
    retentionDeadline: '2026-07-08',
    photoUrl: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=400&q=80',
    reporter: 'Lab Assistant'
  },
  {
    id: 'LF-2026-005',
    type: 'found',
    name: 'Grey Dell Backpack',
    category: 'Bags',
    description: 'Water-resistant grey backpack with multiple zipper compartments.',
    privateDesc: 'Front pocket contains a student ID card lanyard.',
    date: '2026-06-05',
    location: 'Main Auditorium',
    color: 'Grey',
    status: 'Eligible for Disposal Review',
    custodyLocation: 'Central Security Room',
    staffInCharge: 'Officer Robert Vance',
    daysUnclaimed: 32,
    retentionDeadline: '2026-06-05',
    photoUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=400&q=80',
    reporter: 'Event Coordinator'
  },
  {
    id: 'LF-2026-006',
    type: 'lost',
    name: 'Brown Leather Wallet',
    category: 'Wallets and Money',
    description: 'Fossil genuine leather bi-fold wallet containing student ID and debit card.',
    privateDesc: 'Contains a polaroid photo in the inner flap.',
    date: '2026-06-11',
    location: 'Sports Complex',
    color: 'Brown',
    status: 'Searching',
    reporter: 'Alex Johnson',
    photoUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'LF-2026-007',
    type: 'lost',
    name: 'University ID Card (B.Tech CSE)',
    category: 'ID Cards',
    description: 'Standard campus ID card with photo and barcode.',
    privateDesc: 'ID Number: CSE2024098',
    date: '2026-06-12',
    location: 'Academic Block B',
    color: 'White/Blue',
    status: 'Searching',
    reporter: 'Alex Johnson',
    photoUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80'
  },
  {
    id: 'LF-2026-008',
    type: 'found',
    name: 'Wireless Bluetooth Earphones',
    category: 'Mobile Phones',
    description: 'White charging case with wireless ear buds inside.',
    privateDesc: 'Left earbud has a tiny nick on the stem.',
    date: '2026-06-09',
    location: 'Main Cafeteria',
    color: 'White',
    status: 'Collected',
    custodyLocation: 'Main Security Gate',
    staffInCharge: 'Officer Robert Vance',
    daysUnclaimed: 0,
    retentionDeadline: '2026-07-09',
    photoUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80',
    reporter: 'Cafeteria Staff'
  }
];

const INITIAL_CLAIMS = [
  {
    id: 'CLM-101',
    itemId: 'LF-2026-003',
    itemName: 'Brass Key Ring with 3 Keys',
    claimant: 'Alex Johnson',
    claimantEmail: 'student@university.edu',
    proofDetails: 'Hostel room 402 key with red campus lanyard',
    reason: 'Dropped my hostel keys near the mess entrance yesterday.',
    status: 'Pending Verification',
    dateSubmitted: '2026-06-12'
  },
  {
    id: 'CLM-102',
    itemId: 'LF-2026-001',
    itemName: 'Black Insulated Water Bottle',
    claimant: 'Alex Johnson',
    claimantEmail: 'student@university.edu',
    proofDetails: 'Initials AJ at the base rubber',
    reason: 'Left it at the library study desk on floor 2.',
    status: 'Approved',
    dateSubmitted: '2026-06-11'
  }
];

const INITIAL_NOTIFICATIONS = [
  { id: 1, title: 'Possible Match Found!', text: 'Your lost ID Card has a potential match in Academic Block B.', time: '10 mins ago', read: false },
  { id: 2, title: 'Claim Status Updated', text: 'Your claim for Black Insulated Water Bottle has been approved.', time: '2 hours ago', read: false },
  { id: 3, title: 'Handover Scheduled', text: 'Collection scheduled at Main Security Gate for Item LF-2026-001.', time: '1 day ago', read: true }
];

export default function App() {
  // Test Supabase database connection
  useEffect(() => {
    const testConnection = async () => {
      const { error } = await supabase
        .from('profiles')
        .select('id')
        .limit(1);

      if (error) {
        console.error('Supabase connection failed:', error.message);
      } else {
        console.log('Supabase connected successfully!');
      }
    };

    testConnection();
  }, []);
  // Persistence state
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('clf_current_user');
    return saved ? JSON.parse(saved) : INITIAL_USERS[0];
  });

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('clf_items');
    return saved ? JSON.parse(saved) : INITIAL_ITEMS;
  });

  const [claims, setClaims] = useState(() => {
    const saved = localStorage.getItem('clf_claims');
    return saved ? JSON.parse(saved) : INITIAL_CLAIMS;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('clf_notifications');
    return saved ? JSON.parse(saved) : INITIAL_NOTIFICATIONS;
  });

  const [categories, setCategories] = useState(() => {
    const saved = localStorage.getItem('clf_categories');
    return saved ? JSON.parse(saved) : INITIAL_CATEGORIES;
  });

  const [locations, setLocations] = useState(() => {
    const saved = localStorage.getItem('clf_locations');
    return saved ? JSON.parse(saved) : INITIAL_LOCATIONS;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedItemForClaim, setSelectedItemForClaim] = useState(null);
  const [selectedItemForDetails, setSelectedItemForDetails] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('clf_current_user', JSON.stringify(currentUser));
  }, [currentUser]);

  useEffect(() => {
    localStorage.setItem('clf_items', JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem('clf_claims', JSON.stringify(claims));
  }, [claims]);

  useEffect(() => {
    localStorage.setItem('clf_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('clf_categories', JSON.stringify(categories));
  }, [categories]);

  useEffect(() => {
    localStorage.setItem('clf_locations', JSON.stringify(locations));
  }, [locations]);

  // Toast helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 4000);
  };

  if (!currentUser) {
    return <LoginPage users={INITIAL_USERS} onLogin={(user) => { setCurrentUser(user); setActiveTab('dashboard'); showToast(`Logged in successfully as ${user.name}`); }} />;
  }

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#1F2937] flex flex-col font-sans">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-5 right-5 z-50 bg-[#17365D] text-white px-5 py-3 rounded-xl shadow-lg border-l-4 border-[#2563EB] flex items-center gap-3 animate-bounce">
          <CheckCircle2 className="w-5 h-5 text-[#16A34A]" />
          <span className="text-sm font-medium">{toastMessage}</span>
        </div>
      )}

      {/* Top Header */}
      <header className="bg-[#17365D] text-white shadow-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="bg-[#2563EB] p-2 rounded-xl text-white shadow-inner">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">Campus Lost & Found</h1>
              <p className="text-xs text-blue-200">University Portal • Secure Verification System</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* Notification bell */}
            <button 
              onClick={() => setActiveTab('notifications')}
              className="relative p-2 rounded-xl hover:bg-blue-900/60 transition text-blue-200 hover:text-white"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {notifications.filter(n => !n.read).length > 0 && (
                <span className="absolute top-1 right-1 bg-[#DC2626] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                  {notifications.filter(n => !n.read).length}
                </span>
              )}
            </button>

            {/* User profile dropdown info */}
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-xs font-semibold">{currentUser.name}</span>
              <span className="text-[10px] text-blue-300 uppercase tracking-wider">{currentUser.role.replace('_', ' ')}</span>
            </div>

            <button 
              onClick={() => {
                setCurrentUser(null);
                showToast("Logged out successfully");
              }}
              className="bg-red-600/80 hover:bg-[#DC2626] text-white px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition shadow"
            >
              <LogOut className="w-3.5 h-3.5" /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col md:flex-row max-w-7xl w-full mx-auto">
        {/* Sidebar Navigation */}
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          userRole={currentUser.role} 
        />

        {/* Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          {activeTab === 'dashboard' && (
            <Dashboard 
              currentUser={currentUser} 
              items={items} 
              claims={claims} 
              setActiveTab={setActiveTab} 
            />
          )}

          {activeTab === 'report_lost' && (
            <ReportItemForm 
              type="lost" 
              currentUser={currentUser} 
              categories={categories} 
              locations={locations} 
              onItemAdded={(newItem) => {
                setItems([newItem, ...items]);
                setNotifications([{ id: Date.now(), title: 'Lost Report Created', text: `Report ID ${newItem.id} has been logged.`, time: 'Just now', read: false }, ...notifications]);
                showToast(`Lost item report ${newItem.id} successfully created!`);
                setActiveTab('my_reports');
              }} 
            />
          )}

          {activeTab === 'report_found' && (
            <ReportItemForm 
              type="found" 
              currentUser={currentUser} 
              categories={categories} 
              locations={locations} 
              onItemAdded={(newItem) => {
                setItems([newItem, ...items]);
                setNotifications([{ id: Date.now(), title: 'Found Report Created', text: `Found item ${newItem.id} logged for campus custody.`, time: 'Just now', read: false }, ...notifications]);
                showToast(`Found item report ${newItem.id} successfully created!`);
                setActiveTab('browse');
              }} 
            />
          )}

          {activeTab === 'browse' && (
            <BrowseItems 
              items={items} 
              categories={categories} 
              locations={locations} 
              onSelectClaim={(item) => setSelectedItemForClaim(item)}
              onViewDetails={(item) => setSelectedItemForDetails(item)}
            />
          )}

          {activeTab === 'my_reports' && (
            <MyReports items={items} currentUser={currentUser} />
          )}

          {activeTab === 'my_claims' && (
            <MyClaims claims={claims} currentUser={currentUser} />
          )}

          {activeTab === 'matches' && (
            <PossibleMatches items={items} currentUser={currentUser} onViewDetails={(item) => setSelectedItemForDetails(item)} />
          )}

          {activeTab === 'notifications' && (
            <NotificationsPanel 
              notifications={notifications} 
              onMarkAllRead={() => {
                setNotifications(notifications.map(n => ({ ...n, read: true })));
                showToast("All notifications marked as read");
              }} 
            />
          )}

          {activeTab === 'security_handover' && (
            <SecurityHandover 
              items={items} 
              claims={claims} 
              currentUser={currentUser} 
              onUpdateItemStatus={(itemId, newStatus, extraData) => {
                setItems(items.map(it => it.id === itemId ? { ...it, status: newStatus, ...extraData } : it));
                showToast(`Item ${itemId} status updated to ${newStatus}`);
              }}
              onUpdateClaimStatus={(claimId, newStatus) => {
                setClaims(claims.map(c => c.id === claimId ? { ...c, status: newStatus } : c));
                showToast(`Claim ${claimId} marked as ${newStatus}`);
              }}
            />
          )}

          {activeTab === 'unclaimed' && (
            <UnclaimedItems 
              items={items} 
              currentUser={currentUser}
              onUpdateStatus={(itemId, status) => {
                setItems(items.map(it => it.id === itemId ? { ...it, status } : it));
                showToast(`Disposal status recorded for ${itemId}`);
              }}
            />
          )}

          {activeTab === 'admin_reports' && (
            <AdminReports items={items} claims={claims} />
          )}

          {activeTab === 'user_management' && (
            <UserManagement users={INITIAL_USERS} currentUser={currentUser} />
          )}

          {activeTab === 'category_location' && (
            <CategoryLocationManager 
              categories={categories} 
              locations={locations}
              onAddCategory={(cat) => { setCategories([...categories, cat]); showToast(`Added category: ${cat}`); }}
              onDeleteCategory={(cat) => { setCategories(categories.filter(c => c !== cat)); showToast(`Removed category`); }}
              onAddLocation={(loc) => { setLocations([...locations, loc]); showToast(`Added location: ${loc}`); }}
              onDeleteLocation={(loc) => { setLocations(locations.filter(l => l !== loc)); showToast(`Removed location`); }}
            />
          )}
        </main>
      </div>

      {/* Claim Modal */}
      {selectedItemForClaim && (
        <ClaimModal 
          item={selectedItemForClaim} 
          currentUser={currentUser}
          onClose={() => setSelectedItemForClaim(null)}
          onSubmitClaim={(newClaim) => {
            setClaims([newClaim, ...claims]);
            setNotifications([{ id: Date.now(), title: 'Claim Submitted', text: `Your claim reference ${newClaim.id} is pending security review.`, time: 'Just now', read: false }, ...notifications]);
            setSelectedItemForClaim(null);
            showToast("Claim submitted successfully! Check 'My Claims' for status.");
          }}
        />
      )}

      {/* Details Modal */}
      {selectedItemForDetails && (
        <DetailsModal 
          item={selectedItemForDetails}
          currentUser={currentUser}
          onClose={() => setSelectedItemForDetails(null)}
          onClaimClick={(item) => {
            setSelectedItemForDetails(null);
            setSelectedItemForClaim(item);
          }}
        />
      )}

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-4 text-center text-xs text-gray-500">
        <p>Campus Lost & Found Management System • University Portal v2.4 (Demo Mode with localStorage)</p>
        <p className="mt-1">For official assistance, contact Campus Security Control Room at ext. 4040.</p>
      </footer>
    </div>
  );
}

// ==========================================
// 1. LOGIN PAGE & ROLE SELECTOR
// ==========================================
function LoginPage({ users, onLogin }) {
  const [selectedUser, setSelectedUser] = useState(users[0]);
  const [showPassword, setShowPassword] = useState(false);
  const [customId, setCustomId] = useState('');
  const [customPass, setCustomPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleDemoLogin = (user) => {
    onLogin(user);
  };

  const handleCustomLogin = (e) => {
    e.preventDefault();
    if (!customId.trim()) {
      setLoginError('Please enter your University ID or Email.');
      return;
    }
    // Match with demo users or create custom student session
    const found = users.find(u => u.email.toLowerCase() === customId.toLowerCase() || u.name.toLowerCase().includes(customId.toLowerCase()));
    if (found) {
      onLogin(found);
    } else {
      // Create guest student session
      const customStudent = {
        id: 'u-custom-' + Date.now(),
        name: customId,
        email: customId + '@university.edu',
        role: 'student',
        dept: 'B.Tech CSE'
      };
      onLogin(customStudent);
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl max-w-4xl w-full grid grid-cols-1 md:grid-cols-2 overflow-hidden border border-gray-100">
        {/* Left Branding Panel */}
        <div className="bg-[#17365D] text-white p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-10 -bottom-10 opacity-10">
            <Shield className="w-64 h-64" />
          </div>
          <div>
            <div className="bg-[#2563EB] w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-inner">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <h1 className="text-2xl font-bold">Campus Lost & Found</h1>
            <p className="text-blue-200 text-sm mt-2">Official University Property Recovery & Security Custody Portal</p>
          </div>
          
          <div className="space-y-4 my-8">
            <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm text-xs border border-white/10">
              <p className="font-semibold text-blue-100">Student & Staff Portal Only</p>
              <p className="text-blue-200 mt-1">Secure claims verification, item custody tracking, and automated matching for university belongings.</p>
            </div>
          </div>

          <div className="text-xs text-blue-300">
            <p>Protected by University IT Security Policy.</p>
          </div>
        </div>

        {/* Right Login Form & Demo Selector */}
        <div className="p-8 flex flex-col justify-center">
          <h2 className="text-xl font-bold text-[#1F2937]">Portal Login</h2>
          <p className="text-xs text-gray-500 mb-6">Choose a pre-configured role or login with your university credentials.</p>

          {loginError && (
            <div className="mb-4 bg-red-50 border-l-4 border-[#DC2626] text-[#DC2626] p-3 text-xs rounded">
              {loginError}
            </div>
          )}

          {/* Quick Demo Role Selector */}
          <div className="mb-6">
            <label className="block text-xs font-semibold text-gray-600 mb-2 uppercase tracking-wider">Quick Demo Roles (Click to Login):</label>
            <div className="grid grid-cols-1 gap-2">
              {users.map((u) => (
                <button
                  key={u.id}
                  onClick={() => handleDemoLogin(u)}
                  className="flex items-center justify-between p-2.5 rounded-xl border border-gray-200 hover:border-[#2563EB] hover:bg-blue-50/50 transition text-left group"
                >
                  <div>
                    <p className="text-xs font-bold text-[#1F2937] group-hover:text-[#2563EB]">{u.name}</p>
                    <p className="text-[10px] text-gray-500">{u.dept} • <span className="font-semibold text-[#2563EB] uppercase">{u.role.replace('_', ' ')}</span></p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#2563EB]" />
                </button>
              ))}
            </div>
          </div>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-gray-200"></div>
            <span className="flex-shrink mx-4 text-gray-400 text-xs">or university credentials</span>
            <div className="flex-grow border-t border-gray-200"></div>
          </div>

          <form onSubmit={handleCustomLogin} className="space-y-4 mt-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">University ID / Email</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input 
                  type="text" 
                  value={customId} 
                  onChange={(e) => setCustomId(e.target.value)}
                  placeholder="e.g. CSE2024098 or student@university.edu"
                  className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
                <input 
                  type={showPassword ? "text" : "password"} 
                  value={customPass} 
                  onChange={(e) => setCustomPass(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-9 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
                />
                <button 
                  type="button" 
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button 
              type="submit"
              className="w-full bg-[#2563EB] hover:bg-[#17365D] text-white py-2.5 rounded-xl text-xs font-bold transition shadow-md"
            >
              Sign In to University Portal
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. SIDEBAR NAVIGATION
// ==========================================
function Sidebar({ activeTab, setActiveTab, userRole }) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart2, roles: ['student', 'security', 'campus_admin', 'sys_admin'] },
    { id: 'report_lost', label: 'Report Lost Item', icon: PlusCircle, roles: ['student', 'campus_admin', 'sys_admin'] },
    { id: 'report_found', label: 'Report Found Item', icon: Package, roles: ['student', 'security', 'campus_admin', 'sys_admin'] },
    { id: 'browse', label: 'Browse Found Items', icon: Search, roles: ['student', 'security', 'campus_admin', 'sys_admin'] },
    { id: 'my_reports', label: 'My Reports', icon: FileText, roles: ['student', 'campus_admin', 'sys_admin'] },
    { id: 'my_claims', label: 'My Claims', icon: UserCheck, roles: ['student', 'campus_admin', 'sys_admin'] },
    { id: 'matches', label: 'Possible Matches', icon: RefreshCw, roles: ['student', 'campus_admin', 'sys_admin'] },
    { id: 'notifications', label: 'Notifications', icon: Bell, roles: ['student', 'security', 'campus_admin', 'sys_admin'] },
    { id: 'security_handover', label: 'Security & Handover', icon: Shield, roles: ['security', 'campus_admin', 'sys_admin'] },
    { id: 'unclaimed', label: 'Unclaimed Items', icon: Clock, roles: ['security', 'campus_admin', 'sys_admin'] },
    { id: 'admin_reports', label: 'Reports & Analytics', icon: BarChart2, roles: ['campus_admin', 'sys_admin'] },
    { id: 'category_location', label: 'Categories & Locations', icon: MapPin, roles: ['campus_admin', 'sys_admin'] },
    { id: 'user_management', label: 'User Management', icon: Settings, roles: ['sys_admin'] },
  ];

  const filteredMenu = menuItems.filter(item => item.roles.includes(userRole));

  return (
    <aside className="w-full md:w-64 bg-white border-r border-gray-200 p-4 flex md:flex-col justify-start overflow-x-auto md:overflow-visible shrink-0">
      <div className="hidden md:block mb-4 px-2">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Navigation Menu</p>
      </div>
      <nav className="flex md:flex-col space-x-2 md:space-x-0 md:space-y-1 w-full">
        {filteredMenu.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-3 px-3 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition ${
                isActive 
                  ? 'bg-[#17365D] text-white shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-100 hover:text-[#17365D]'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-500'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

// ==========================================
// 3. DASHBOARD VIEW
// ==========================================
function Dashboard({ currentUser, items, claims, setActiveTab }) {
  const lostCount = items.filter(i => i.type === 'lost').length;
  const foundCount = items.filter(i => i.type === 'found').length;
  const pendingClaimsCount = claims.filter(c => c.status === 'Pending Verification').length;
  const returnedCount = items.filter(i => i.status === 'Collected').length;

  const myItems = items.filter(i => i.reporter === currentUser.name);
  const myClaims = claims.filter(c => c.claimant === currentUser.name);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-[#17365D] to-[#2563EB] text-white p-6 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="bg-white/20 text-xs px-2.5 py-1 rounded-full font-medium">Role: {currentUser.role.replace('_', ' ').toUpperCase()}</span>
          <h2 className="text-2xl font-bold mt-2">Welcome back, {currentUser.name}!</h2>
          <p className="text-blue-100 text-xs mt-1">Department: {currentUser.dept} • Campus Lost & Found System</p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setActiveTab('report_lost')} 
            className="bg-white text-[#17365D] hover:bg-blue-50 px-4 py-2 rounded-xl text-xs font-bold transition shadow"
          >
            Report Lost Item
          </button>
          <button 
            onClick={() => setActiveTab('browse')} 
            className="bg-[#2563EB] hover:bg-blue-700 text-white border border-white/20 px-4 py-2 rounded-xl text-xs font-bold transition shadow"
          >
            Browse Found Items
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Lost Items Reported</p>
            <h3 className="text-2xl font-bold text-[#1F2937] mt-1">{lostCount}</h3>
          </div>
          <div className="bg-blue-50 p-3 rounded-xl text-[#2563EB]">
            <FileText className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Found Items Reported</p>
            <h3 className="text-2xl font-bold text-[#1F2937] mt-1">{foundCount}</h3>
          </div>
          <div className="bg-emerald-50 p-3 rounded-xl text-[#16A34A]">
            <Package className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Claims Pending</p>
            <h3 className="text-2xl font-bold text-[#1F2937] mt-1">{pendingClaimsCount}</h3>
          </div>
          <div className="bg-amber-50 p-3 rounded-xl text-[#F59E0B]">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-medium">Successfully Returned</p>
            <h3 className="text-2xl font-bold text-[#1F2937] mt-1">{returnedCount}</h3>
          </div>
          <div className="bg-green-50 p-3 rounded-xl text-[#16A34A]">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Quick Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Reports Snippet */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-sm text-[#1F2937]">My Recent Reports</h3>
            <button onClick={() => setActiveTab('my_reports')} className="text-xs text-[#2563EB] font-semibold hover:underline">View All</button>
          </div>
          {myItems.length === 0 ? (
            <p className="text-xs text-gray-400 py-6 text-center">You have not reported any items yet.</p>
          ) : (
            <div className="space-y-3">
              {myItems.slice(0, 3).map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div className="flex items-center space-x-3">
                    <img src={item.photoUrl} alt="" className="w-10 h-10 rounded-lg object-cover" onError={(e) => {
  (e.target as HTMLImageElement).src =
    'https://placehold.co/100x100/17365D/FFF?text=Item';
}} />
                    <div>
                      <p className="text-xs font-bold text-[#1F2937]">{item.name}</p>
                      <p className="text-[10px] text-gray-500">{item.id} • {item.date}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-1 rounded-full font-semibold ${item.type === 'lost' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                    {item.type.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* My Claims Snippet */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-sm text-[#1F2937]">My Claims Status</h3>
            <button onClick={() => setActiveTab('my_claims')} className="text-xs text-[#2563EB] font-semibold hover:underline">View All</button>
          </div>
          {myClaims.length === 0 ? (
            <p className="text-xs text-gray-400 py-6 text-center">You have not submitted any claims yet.</p>
          ) : (
            <div className="space-y-3">
              {myClaims.slice(0, 3).map(claim => (
                <div key={claim.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 border border-gray-100">
                  <div>
                    <p className="text-xs font-bold text-[#1F2937]">{claim.itemName}</p>
                    <p className="text-[10px] text-gray-500">Claim ID: {claim.id} • {claim.dateSubmitted}</p>
                  </div>
                  <span className={`text-[10px] px-2.5 py-1 rounded-full font-semibold ${
                    claim.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    claim.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {claim.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. MODULE 1: ITEM REPORTING FORM
// ==========================================
function ReportItemForm({ type, currentUser, categories, locations, onItemAdded }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState('');
  const [privateDesc, setPrivateDesc] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [location, setLocation] = useState(locations[0]);
  const [color, setColor] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !description.trim() || !color.trim()) {
      setError('Please fill in all required fields (Item Name, Description, Color).');
      return;
    }

    const newId = `LF-2026-${Math.floor(100 + Math.random() * 900)}`;
    const newItem = {
      id: newId,
      type,
      name,
      category,
      description,
      privateDesc: type === 'lost' ? privateDesc : '',
      date,
      location,
      color,
      status: type === 'lost' ? 'Searching' : 'In Custody',
      custodyLocation: type === 'found' ? 'Main Security Desk' : undefined,
      staffInCharge: type === 'found' ? 'Officer Robert Vance' : undefined,
      daysUnclaimed: type === 'found' ? 1 : undefined,
      retentionDeadline: type === 'found' ? new Date(Date.now() + 30*86400000).toISOString().split('T')[0] : undefined,
      photoUrl: photoUrl.trim() || 'https://images.unsplash.com/photo-1584438784894-089d6a62b8fa?auto=format&fit=crop&w=400&q=80',
      reporter: currentUser.name
    };

    onItemAdded(newItem);
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
      <div className="flex items-center space-x-3 mb-6 border-b border-gray-100 pb-4">
        <div className={`p-2.5 rounded-xl text-white ${type === 'lost' ? 'bg-amber-600' : 'bg-[#2563EB]'}`}>
          {type === 'lost' ? <FileText className="w-6 h-6" /> : <Package className="w-6 h-6" />}
        </div>
        <div>
          <h2 className="text-lg font-bold text-[#1F2937]">{type === 'lost' ? 'Report a Lost Item' : 'Report a Found Item'}</h2>
          <p className="text-xs text-gray-500">Provide accurate details to assist campus security and students.</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border-l-4 border-[#DC2626] text-[#DC2626] p-3 text-xs rounded">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Item Name *</label>
            <input 
              type="text" 
              value={name} 
              onChange={e => setName(e.target.value)}
              placeholder="e.g. Black Dell Backpack"
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Category *</label>
            <select 
              value={category} 
              onChange={e => setCategory(e.target.value)}
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none bg-white"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Date {type === 'lost' ? 'Lost' : 'Found'} *</label>
            <input 
              type="date" 
              value={date} 
              onChange={e => setDate(e.target.value)}
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Campus Location *</label>
            <select 
              value={location} 
              onChange={e => setLocation(e.target.value)}
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none bg-white"
            >
              {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Color / Distinguishing Mark *</label>
            <input 
              type="text" 
              value={color} 
              onChange={e => setColor(e.target.value)}
              placeholder="e.g. Charcoal Grey"
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Public Description *</label>
          <textarea 
            rows={3}
            value={description} 
            onChange={e => setDescription(e.target.value)}
            placeholder="Describe the item generally. Do not disclose sensitive serial numbers or private identifiers here."
            className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
          ></textarea>
        </div>

        {type === 'lost' && (
          <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl">
            <label className="block text-xs font-bold text-amber-900 mb-1">Private Identifying Description (Only visible to Security)</label>
            <p className="text-[10px] text-amber-700 mb-2">Provide unique details like engravings, serial numbers, passwords, or specific contents to verify ownership during a claim.</p>
            <textarea 
              rows={2}
              value={privateDesc} 
              onChange={e => setPrivateDesc(e.target.value)}
              placeholder="e.g. Serial #DX9182, passcode ends in 44"
              className="w-full p-2.5 border border-amber-300 rounded-xl text-xs focus:ring-2 focus:ring-amber-500 focus:outline-none bg-white"
            ></textarea>
          </div>
        )}

        {type === 'found' && (
          <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl text-xs text-blue-800 flex items-center gap-2">
            <Info className="w-5 h-5 text-[#2563EB] shrink-0" />
            <span>Reminder: Do not publish sensitive personal identifying data in public descriptions. Security will verify ownership securely.</span>
          </div>
        )}

        <div>
          <label className="block text-xs font-semibold text-gray-700 mb-1">Item Photograph URL (Optional)</label>
          <input 
            type="url" 
            value={photoUrl} 
            onChange={e => setPhotoUrl(e.target.value)}
            placeholder="https://images.unsplash.com/... (leave blank for default)"
            className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <button 
            type="submit"
            className="bg-[#2563EB] hover:bg-[#17365D] text-white px-6 py-2.5 rounded-xl text-xs font-bold transition shadow-md"
          >
            Submit {type === 'lost' ? 'Lost Report' : 'Found Report'}
          </button>
        </div>
      </form>
    </div>
  );
}

// ==========================================
// 5. MODULE 2: CATEGORY & LOCATION MANAGEMENT
// ==========================================
function CategoryLocationManager({ categories, locations, onAddCategory, onDeleteCategory, onAddLocation, onDeleteLocation }) {
  const [newCat, setNewCat] = useState('');
  const [newLoc, setNewLoc] = useState('');

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-[#1F2937] mb-2">Category & Campus Location Management</h3>
        <p className="text-xs text-gray-500 mb-6">Administrators can configure classification categories and campus locations.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Categories */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">Item Categories</h4>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newCat} 
                onChange={e => setNewCat(e.target.value)}
                placeholder="New Category Name"
                className="flex-1 p-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
              />
              <button 
                onClick={() => { if(newCat.trim()) { onAddCategory(newCat.trim()); setNewCat(''); }}}
                className="bg-[#2563EB] text-white px-3 py-2 rounded-xl text-xs font-bold"
              >
                Add
              </button>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 max-h-60 overflow-y-auto space-y-2">
              {categories.map(cat => (
                <div key={cat} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-100 text-xs">
                  <span>{cat}</span>
                  <button onClick={() => onDeleteCategory(cat)} className="text-red-500 hover:text-red-700">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700">Campus Locations</h4>
            <div className="flex gap-2">
              <input 
                type="text" 
                value={newLoc} 
                onChange={e => setNewLoc(e.target.value)}
                placeholder="New Location Name"
                className="flex-1 p-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
              />
              <button 
                onClick={() => { if(newLoc.trim()) { onAddLocation(newLoc.trim()); setNewLoc(''); }}}
                className="bg-[#2563EB] text-white px-3 py-2 rounded-xl text-xs font-bold"
              >
                Add
              </button>
            </div>
            <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 max-h-60 overflow-y-auto space-y-2">
              {locations.map(loc => (
                <div key={loc} className="flex justify-between items-center bg-white p-2.5 rounded-lg border border-gray-100 text-xs">
                  <span>{loc}</span>
                  <button onClick={() => onDeleteLocation(loc)} className="text-red-500 hover:text-red-700">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 6. MODULE 3: MATCHING ENGINE
// ==========================================
function PossibleMatches({ items, currentUser, onViewDetails }) {
  const lostItems = items.filter(i => i.type === 'lost' && i.reporter === currentUser.name);
  const foundItems = items.filter(i => i.type === 'found');

  // Simple scoring algorithm comparing lost vs found
 const matches: Array<{
  lostItem: any;
  foundItem: any;
  score: number;
}> = [];
  lostItems.forEach(lost => {
    foundItems.forEach(found => {
      let score = 40; // base
      if (lost.category === found.category) score += 30;
      if (lost.location === found.location) score += 20;
      if (lost.color && found.color && lost.color.toLowerCase() === found.color.toLowerCase()) score += 10;
      
      if (score >= 60) {
        matches.push({
          lostItem: lost,
          foundItem: found,
          score: Math.min(score, 98)
        });
      }
    });
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-4">
          <div className="bg-blue-50 p-2.5 rounded-xl text-[#2563EB]">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1F2937]">Automated Approximate Matching Engine</h3>
            <p className="text-xs text-gray-500">System compares your lost item reports with newly logged found items based on category, location, and color attributes.</p>
          </div>
        </div>

        {matches.length === 0 ? (
          <div className="text-center py-12">
            <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-[#1F2937]">No High-Confidence Matches Found</h4>
            <p className="text-xs text-gray-500 mt-1">We will continue scanning new found items automatically.</p>
          </div>
        ) : (
          <div className="space-y-4 mt-6">
            {matches.map((m, idx) => (
              <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center space-x-4">
                  <img src={m.foundItem.photoUrl} alt="" className="w-16 h-16 rounded-xl object-cover" />
                  <div>
                    <span className="text-[10px] bg-green-100 text-green-800 font-bold px-2 py-0.5 rounded-full">
                      {m.score}% Approximate Similarity Score
                    </span>
                    <h4 className="text-sm font-bold text-[#1F2937] mt-1">Found: {m.foundItem.name}</h4>
                    <p className="text-xs text-gray-500">Matches your lost report: <span className="font-semibold text-[#2563EB]">{m.lostItem.name}</span></p>
                    <p className="text-[10px] text-gray-400 mt-1">Found at {m.foundItem.location} on {m.foundItem.date}</p>
                  </div>
                </div>

                <button 
                  onClick={() => onViewDetails(m.foundItem)}
                  className="bg-[#2563EB] hover:bg-[#17365D] text-white px-4 py-2 rounded-xl text-xs font-bold transition shadow"
                >
                  View Found Item & Claim
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 7. MODULE 4 & 5: PUBLIC BOARD, SEARCH & CLAIM WORKFLOW
// ==========================================
function BrowseItems({ items, categories, locations, onSelectClaim, onViewDetails }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [selectedLoc, setSelectedLoc] = useState('All');

  const foundItems = items.filter(i => i.type === 'found');

  const filtered = foundItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCat === 'All' || item.category === selectedCat;
    const matchesLoc = selectedLoc === 'All' || item.location === selectedLoc;
    return matchesSearch && matchesCat && matchesLoc;
  });

  return (
    <div className="space-y-6">
      {/* Search & Filters */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-4">
        <h3 className="text-base font-bold text-[#1F2937]">Browse Found Campus Items</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
            <input 
              type="text" 
              value={searchTerm} 
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Search item name or description..."
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
            />
          </div>

          <div>
            <select 
              value={selectedCat} 
              onChange={e => setSelectedCat(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none bg-white"
            >
              <option value="All">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <select 
              value={selectedLoc} 
              onChange={e => setSelectedLoc(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none bg-white"
            >
              <option value="All">All Locations</option>
              {locations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Found Items */}
      {filtered.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl text-center shadow-sm border border-gray-100">
          <Package className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h4 className="text-sm font-bold text-gray-700">No matching found items</h4>
          <p className="text-xs text-gray-400 mt-1">Try broadening your search criteria or checking back later.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col justify-between hover:shadow-md transition">
              <div>
                <div className="relative h-48 bg-gray-100">
                  <img 
                    src={item.photoUrl} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    onError={(e)=>{(e.target as HTMLImageElement).src='https://placehold.co/400x300/17365D/FFF?text=Campus+Item'}}
                  />
                  <span className="absolute top-3 right-3 bg-[#17365D] text-white text-[10px] px-2.5 py-1 rounded-full font-semibold shadow">
                    {item.status}
                  </span>
                </div>

                <div className="p-4 space-y-2">
                  <span className="text-[10px] font-semibold text-[#2563EB] uppercase tracking-wider">{item.category}</span>
                  <h4 className="text-sm font-bold text-[#1F2937]">{item.name}</h4>
                  <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                  
                  <div className="flex items-center text-[10px] text-gray-400 gap-4 pt-2">
                    <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {item.location}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {item.date}</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
                <button 
                  onClick={() => onViewDetails(item)}
                  className="flex-1 bg-white border border-gray-300 hover:bg-gray-100 text-gray-700 py-2 rounded-xl text-xs font-bold transition"
                >
                  View Details
                </button>
                <button 
                  onClick={() => onSelectClaim(item)}
                  className="flex-1 bg-[#2563EB] hover:bg-[#17365D] text-white py-2 rounded-xl text-xs font-bold transition shadow"
                >
                  Claim Item
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Claim Modal Component
function ClaimModal({ item, currentUser, onClose, onSubmitClaim }) {
  const [proofDetails, setProofDetails] = useState('');
  const [reason, setReason] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!proofDetails.trim() || !reason.trim()) {
      setError('Please provide detailed ownership proof and reason for your claim.');
      return;
    }

    const newClaim = {
      id: `CLM-${Math.floor(100 + Math.random() * 900)}`,
      itemId: item.id,
      itemName: item.name,
      claimant: currentUser.name,
      claimantEmail: currentUser.email,
      proofDetails,
      reason,
      status: 'Pending Verification',
      dateSubmitted: new Date().toISOString().split('T')[0]
    };

    onSubmitClaim(newClaim);
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-gray-100">
        <h3 className="text-lg font-bold text-[#1F2937]">Submit Ownership Claim</h3>
        <p className="text-xs text-gray-500 mt-1">Item: <span className="font-semibold text-[#17365D]">{item.name}</span> ({item.id})</p>

        {error && (
          <div className="mt-4 bg-red-50 border-l-4 border-[#DC2626] text-[#DC2626] p-3 text-xs rounded">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Additional Ownership Proof / Unique Details *</label>
            <p className="text-[10px] text-gray-400 mb-2">Provide un-published details (e.g. passcode, wallpaper image, distinctive scratch, serial number) to prove this belongs to you.</p>
            <textarea 
              rows={3}
              value={proofDetails}
              onChange={e => setProofDetails(e.target.value)}
              placeholder="e.g. Lock screen has a photo of my pet dog..."
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
            ></textarea>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Reason for Claim / Where & When Lost *</label>
            <input 
              type="text"
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="e.g. Left behind in lab B-204 on Monday afternoon"
              className="w-full p-2.5 border border-gray-300 rounded-xl text-xs focus:ring-2 focus:ring-[#2563EB] focus:outline-none"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button 
              type="button" 
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-medium text-gray-700 hover:bg-gray-50"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="bg-[#2563EB] hover:bg-[#17365D] text-white px-5 py-2 rounded-xl text-xs font-bold shadow"
            >
              Submit Claim
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// Details Modal Component
function DetailsModal({ item, currentUser, onClose, onClaimClick }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-xl border border-gray-100 space-y-4">
        <div className="flex justify-between items-start">
          <div>
            <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2.5 py-1 rounded-full uppercase">{item.category}</span>
            <h3 className="text-lg font-bold text-[#1F2937] mt-2">{item.name}</h3>
            <p className="text-xs text-gray-400">Reference ID: {item.id}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 font-bold text-lg">×</button>
        </div>

        <img src={item.photoUrl} alt="" className="w-full h-56 object-cover rounded-xl" />

        <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 rounded-xl text-xs">
          <div>
            <p className="text-gray-400">Location Found:</p>
            <p className="font-bold text-[#1F2937] mt-0.5">{item.location}</p>
          </div>
          <div>
            <p className="text-gray-400">Date Found:</p>
            <p className="font-bold text-[#1F2937] mt-0.5">{item.date}</p>
          </div>
          <div>
            <p className="text-gray-400">Current Custody:</p>
            <p className="font-bold text-[#1F2937] mt-0.5">{item.custodyLocation || 'Campus Security'}</p>
          </div>
          <div>
            <p className="text-gray-400">Status:</p>
            <p className="font-bold text-emerald-600 mt-0.5">{item.status}</p>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold text-gray-700 mb-1">General Description:</h4>
          <p className="text-xs text-gray-600 leading-relaxed">{item.description}</p>
        </div>

        <div className="flex justify-end space-x-3 pt-2">
          <button onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-xl text-xs font-medium text-gray-700">Close</button>
          {item.type === 'found' && (
            <button 
              onClick={() => onClaimClick(item)}
              className="bg-[#2563EB] hover:bg-[#17365D] text-white px-5 py-2 rounded-xl text-xs font-bold shadow"
            >
              Claim This Item
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// My Reports Component
function MyReports({ items, currentUser }) {
  const mine = items.filter(i => i.reporter === currentUser.name);
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-[#1F2937] mb-1">My Reported Items</h3>
        <p className="text-xs text-gray-500 mb-6">Track all lost and found item reports submitted by you.</p>

        {mine.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-12">You have not submitted any reports.</p>
        ) : (
          <div className="space-y-4">
            {mine.map(item => (
              <div key={item.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center space-x-4">
                  <img src={item.photoUrl} alt="" className="w-14 h-14 rounded-xl object-cover" />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${item.type === 'lost' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                        {item.type.toUpperCase()}
                      </span>
                      <span className="text-xs text-gray-400">{item.id}</span>
                    </div>
                    <h4 className="text-sm font-bold text-[#1F2937] mt-1">{item.name}</h4>
                    <p className="text-xs text-gray-500">{item.location} • {item.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#2563EB] bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
                    {item.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// My Claims Component
function MyClaims({ claims, currentUser }) {
  const mine = claims.filter(c => c.claimant === currentUser.name);
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-[#1F2937] mb-1">My Ownership Claims</h3>
        <p className="text-xs text-gray-500 mb-6">Review claim verification progress and security instructions.</p>

        {mine.length === 0 ? (
          <p className="text-xs text-gray-400 text-center py-12">You have not filed any claims.</p>
        ) : (
          <div className="space-y-4">
            {mine.map(c => (
              <div key={c.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-3">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[10px] font-bold text-gray-400">Claim ID: {c.id}</span>
                    <h4 className="text-sm font-bold text-[#1F2937]">{c.itemName}</h4>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full font-bold ${
                    c.status === 'Approved' ? 'bg-green-100 text-green-800' :
                    c.status === 'Rejected' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {c.status}
                  </span>
                </div>
                <div className="text-xs text-gray-600 bg-white p-3 rounded-lg border border-gray-100">
                  <p><span className="font-semibold">Submitted Proof:</span> {c.proofDetails}</p>
                  <p className="mt-1"><span className="font-semibold">Reason:</span> {c.reason}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// 8. MODULE 6: SECURITY & HANDOVER
// ==========================================
function SecurityHandover({ items, claims, currentUser, onUpdateItemStatus, onUpdateClaimStatus }) {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-emerald-50 p-2.5 rounded-xl text-[#16A34A]">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1F2937]">Security Personnel Custody & Handover</h3>
            <p className="text-xs text-gray-500">Review claims, verify ownership, and schedule secure handovers.</p>
          </div>
        </div>

        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Pending Claims for Review</h4>
        <div className="space-y-4 mb-8">
          {claims.filter(c => c.status === 'Pending Verification').length === 0 ? (
            <p className="text-xs text-gray-400 py-4 bg-gray-50 rounded-xl text-center">No claims pending security verification.</p>
          ) : (
            claims.filter(c => c.status === 'Pending Verification').map(claim => (
              <div key={claim.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded-full">{claim.id}</span>
                    <span className="text-xs text-gray-500">Claimant: <strong className="text-[#1F2937]">{claim.claimant}</strong></span>
                  </div>
                  <h4 className="text-sm font-bold text-[#1F2937] mt-1">Item: {claim.itemName}</h4>
                  <p className="text-xs text-gray-600 mt-1 bg-white p-2.5 rounded-lg border border-gray-100">
                    <strong>Proof Provided:</strong> {claim.proofDetails}
                  </p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button 
                    onClick={() => {
                      onUpdateClaimStatus(claim.id, 'Approved');
                      onUpdateItemStatus(claim.itemId, 'Awaiting Collection');
                    }}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow"
                  >
                    Approve Claim
                  </button>
                  <button 
                    onClick={() => onUpdateClaimStatus(claim.id, 'Rejected')}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow"
                  >
                    Reject
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Custody Items & Handover Execution</h4>
        <div className="space-y-3">
          {items.filter(i => i.type === 'found').map(item => (
            <div key={item.id} className="bg-white p-4 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center space-x-3">
                <img src={item.photoUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <h5 className="text-xs font-bold text-[#1F2937]">{item.name} ({item.id})</h5>
                  <p className="text-[10px] text-gray-500">Custody: {item.custodyLocation || 'Security Desk'} • Status: <strong className="text-[#2563EB]">{item.status}</strong></p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {item.status !== 'Collected' && (
                  <button 
                    onClick={() => onUpdateItemStatus(item.id, 'Collected', { daysUnclaimed: 0 })}
                    className="bg-[#16A34A] hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold shadow"
                  >
                    Record Handover & Collection
                  </button>
                )}
                <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold ${item.status === 'Collected' ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'}`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 9. MODULE 7: UNCLAIMED ITEMS & DISPOSAL
// ==========================================
function UnclaimedItems({ items, currentUser, onUpdateStatus }) {
  const foundItems = items.filter(i => i.type === 'found' && i.status !== 'Collected');

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-amber-50 p-2.5 rounded-xl text-[#F59E0B]">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#1F2937]">Unclaimed Items & Disposal Policy Management</h3>
            <p className="text-xs text-gray-500">Review items past retention deadlines and record authorized disposal decisions.</p>
          </div>
        </div>

        <div className="space-y-4">
          {foundItems.map(item => (
            <div key={item.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div className="flex items-center space-x-3">
                <img src={item.photoUrl} alt="" className="w-12 h-12 rounded-lg object-cover" />
                <div>
                  <h4 className="text-xs font-bold text-[#1F2937]">{item.name} ({item.id})</h4>
                  <p className="text-[10px] text-gray-500">Found on {item.date} • Days Unclaimed: <strong className="text-amber-600">{item.daysUnclaimed || 15} days</strong></p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <select 
                  value={item.status} 
                  onChange={e => onUpdateStatus(item.id, e.target.value)}
                  className="p-2 border border-gray-300 rounded-xl text-xs bg-white font-medium focus:ring-2 focus:ring-[#2563EB]"
                >
                  <option value="In Custody">In Custody</option>
                  <option value="Awaiting Claim">Awaiting Claim</option>
                  <option value="Eligible for Disposal Review">Eligible for Disposal Review</option>
                  <option value="Disposal Recorded">Disposal Recorded</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 10. ADMIN REPORTS & ANALYTICS
// ==========================================
function AdminReports({ items, claims }) {
  const total = items.length;
  const returned = items.filter(i => i.status === 'Collected').length;
  const pending = claims.filter(c => c.status === 'Pending Verification').length;

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-[#1F2937] mb-1">Campus Administration Reports & Analytics</h3>
        <p className="text-xs text-gray-500 mb-6">Overview of campus lost & found recovery metrics and verification outcomes.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <p className="text-xs text-blue-800 font-semibold">Total Items Logged</p>
            <h4 className="text-2xl font-bold text-[#17365D] mt-1">{total}</h4>
          </div>
          <div className="bg-green-50 p-4 rounded-xl border border-green-200">
            <p className="text-xs text-green-800 font-semibold">Return Success Rate</p>
            <h4 className="text-2xl font-bold text-[#16A34A] mt-1">{total ? Math.round((returned/total)*100) : 0}%</h4>
          </div>
          <div className="bg-amber-50 p-4 rounded-xl border border-amber-200">
            <p className="text-xs text-amber-800 font-semibold">Pending Claims</p>
            <h4 className="text-2xl font-bold text-[#F59E0B] mt-1">{pending}</h4>
          </div>
        </div>

        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-700 mb-3">Items by Category</h4>
        <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2">
          {['Mobile Phones', 'Laptops and Electronics', 'ID Cards', 'Wallets and Money', 'Keys'].map(cat => {
            const count = items.filter(i => i.category === cat).length;
            return (
              <div key={cat} className="flex justify-between items-center text-xs bg-white p-2.5 rounded-lg border border-gray-100">
                <span className="font-medium text-[#1F2937]">{cat}</span>
                <span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded-full font-bold">{count} items</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 11. USER MANAGEMENT (SysAdmin)
// ==========================================
function UserManagement({ users, currentUser }) {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-[#1F2937] mb-1">System User & Role Management</h3>
        <p className="text-xs text-gray-500 mb-6">Manage university roles and permissions.</p>

        <div className="space-y-3">
          {users.map(u => (
            <div key={u.id} className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex justify-between items-center">
              <div>
                <h4 className="text-xs font-bold text-[#1F2937]">{u.name}</h4>
                <p className="text-[10px] text-gray-500">{u.email} • {u.dept}</p>
              </div>
              <span className="text-[10px] bg-[#17365D] text-white px-3 py-1 rounded-full uppercase font-bold">
                {u.role.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 12. NOTIFICATIONS PANEL
// ==========================================
function NotificationsPanel({ notifications, onMarkAllRead }) {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h3 className="text-lg font-bold text-[#1F2937]">In-App Notifications</h3>
            <p className="text-xs text-gray-500">Campus portal alerts and match updates.</p>
          </div>
          <button 
            onClick={onMarkAllRead}
            className="text-xs text-[#2563EB] font-semibold hover:underline"
          >
            Mark all as read
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map(n => (
            <div key={n.id} className={`p-4 rounded-xl border transition ${n.read ? 'bg-white border-gray-200' : 'bg-blue-50/60 border-blue-200'}`}>
              <div className="flex justify-between items-start">
                <h4 className="text-xs font-bold text-[#1F2937]">{n.title}</h4>
                <span className="text-[10px] text-gray-400">{n.time}</span>
              </div>
              <p className="text-xs text-gray-600 mt-1">{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
