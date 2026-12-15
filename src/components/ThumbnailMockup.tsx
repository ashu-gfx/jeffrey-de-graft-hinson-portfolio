import React from "react";

interface ThumbnailMockupProps {
  type: string;
  className?: string;
}

export const ThumbnailMockup: React.FC<ThumbnailMockupProps> = ({ type, className = "" }) => {
  const containerClass = `w-full h-full select-none overflow-hidden relative rounded-lg ${className}`;

  switch (type) {
    case "givewp_campaigns":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#f8fafc]">
            {/* Header bar */}
            <rect x="0" y="0" width="800" height="50" fill="#2d0d01" />
            <circle cx="30" cy="25" r="6" fill="#ff6700" />
            <circle cx="50" cy="25" r="6" fill="#e2e8f0" opacity="0.3" />
            <circle cx="70" cy="25" r="6" fill="#e2e8f0" opacity="0.3" />
            <rect x="120" y="18" width="120" height="14" rx="4" fill="#fff" opacity="0.2" />

            {/* Sidebar */}
            <rect x="0" y="50" width="80" height="450" fill="#f1f5f9" />
            <rect x="15" y="80" width="50" height="10" rx="3" fill="#cbd5e1" />
            <rect x="15" y="110" width="50" height="10" rx="3" fill="#cbd5e1" />
            <rect x="15" y="140" width="50" height="10" rx="3" fill="#cbd5e1" />
            <rect x="15" y="170" width="50" height="10" rx="3" fill="#ff6700" />

            {/* Main Dashboard Panel */}
            <rect x="100" y="70" width="670" height="400" rx="8" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            
            {/* Sub-Header */}
            <text x="130" y="115" fontFamily="'Space Grotesk', sans-serif" fontSize="22" fontWeight="700" fill="#2d0d01">Donation Campaigns</text>
            <rect x="620" y="95" width="120" height="30" rx="15" fill="#ff6700" />
            <text x="645" y="114" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#fff">NEW CAMPAIGN</text>

            {/* Left Card - Stats */}
            <rect x="130" y="150" width="230" height="140" rx="8" fill="#fff" stroke="#f1f5f9" strokeWidth="2" />
            <text x="150" y="185" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#64748b">REVENUE COLLECTED</text>
            <text x="150" y="225" fontFamily="'Space Grotesk', sans-serif" fontSize="32" fontWeight="700" fill="#ff6700">$7,525.00</text>
            <rect x="150" y="245" width="190" height="6" rx="3" fill="#f1f5f9" />
            <rect x="150" y="245" width="114" height="6" rx="3" fill="#ff6700" />
            <text x="150" y="270" fontFamily="sans-serif" fontSize="11" fill="#94a3b8">Goal: $20,000.00 (38.2%)</text>

            {/* Middle Card - Donor Count */}
            <rect x="380" y="150" width="150" height="140" rx="8" fill="#fff" stroke="#f1f5f9" strokeWidth="2" />
            <text x="400" y="185" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#64748b">DONORS</text>
            <text x="400" y="225" fontFamily="'Space Grotesk', sans-serif" fontSize="36" fontWeight="700" fill="#2d0d01">32</text>
            <text x="400" y="260" fontFamily="sans-serif" fontSize="11" fill="#22c55e">↑ 12% this week</text>

            {/* Right Card - Days Left */}
            <rect x="550" y="150" width="180" height="140" rx="8" fill="#fff" stroke="#f1f5f9" strokeWidth="2" />
            <text x="570" y="185" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#64748b">DAYS REMAINING</text>
            <text x="570" y="225" fontFamily="'Space Grotesk', sans-serif" fontSize="36" fontWeight="700" fill="#2d0d01">28</text>
            <text x="570" y="260" fontFamily="sans-serif" fontSize="11" fill="#eab308">Expires: June 25</text>

            {/* Chart Simulation */}
            <rect x="130" y="310" width="600" height="130" rx="8" fill="#fafafa" stroke="#eed" />
            <path d="M 150 410 L 220 380 L 290 395 L 360 340 L 430 350 L 500 325 L 570 335 L 640 315 L 710 320" fill="none" stroke="#2d0d01" strokeWidth="3" strokeLinecap="round" />
            <circle cx="500" cy="325" r="4" fill="#ff6700" />
            <circle cx="710" cy="320" r="4" fill="#ff6700" />
          </svg>
        </div>
      );

    case "admin_redesigns":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#1e293b]">
            {/* Sidebar */}
            <rect x="0" y="0" width="220" height="500" fill="#0f172a" />
            <rect x="20" y="30" width="130" height="25" rx="4" fill="#ff6700" />
            <rect x="20" y="85" width="150" height="14" rx="4" fill="#475569" />
            <rect x="20" y="125" width="110" height="14" rx="4" fill="#334155" />
            <rect x="20" y="165" width="130" height="14" rx="4" fill="#334155" />
            <rect x="20" y="205" width="90" height="14" rx="4" fill="#334155" />
            <rect x="20" y="245" width="125" height="14" rx="4" fill="#334155" />

            {/* Main Panel */}
            <rect x="240" y="25" width="535" height="450" rx="8" fill="#fff" />
            <text x="270" y="65" fontFamily="'Space Grotesk', sans-serif" fontSize="20" fontWeight="700" fill="#0f172a">Donors &amp; Contributions</text>

            {/* Tabs */}
            <rect x="270" y="90" width="100" height="28" rx="14" fill="#f1f5f9" />
            <rect x="380" y="90" width="100" height="28" rx="14" fill="#ff6700" />
            <rect x="490" y="90" width="100" height="28" rx="14" fill="#f1f5f9" />
            <text x="295" y="108" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#64748b">Donations</text>
            <text x="410" y="108" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#fff">Subscribers</text>
            <text x="515" y="108" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#64748b">Reports</text>

            {/* Table Header */}
            <rect x="270" y="135" width="475" height="35" fill="#f8fafc" rx="4" />
            <text x="290" y="157" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">DONOR</text>
            <text x="450" y="157" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">AMOUNT</text>
            <text x="580" y="157" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">STATUS</text>

            {/* Table Row 1 */}
            <rect x="270" y="180" width="475" height="50" rx="4" fill="#fff" stroke="#f1f5f9" strokeWidth="1" />
            <circle cx="300" cy="205" r="14" fill="#cbd5e1" />
            <text x="325" y="210" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#0f172a">Akosua Boateng</text>
            <text x="450" y="210" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#0f172a">$250.00</text>
            <rect x="580" y="195" width="70" height="20" rx="10" fill="#dcfce7" />
            <text x="598" y="209" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#15803d">ACTIVE</text>

            {/* Table Row 2 */}
            <rect x="270" y="240" width="475" height="50" rx="4" fill="#fff" stroke="#f1f5f9" strokeWidth="1" />
            <circle cx="300" cy="265" r="14" fill="#ff6700" opacity="0.2" />
            <text x="325" y="270" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#0f172a">Kofi Mensah</text>
            <text x="450" y="270" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#0f172a">$1,200.00</text>
            <rect x="580" y="255" width="70" height="20" rx="10" fill="#dcfce7" />
            <text x="598" y="269" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#15803d">ACTIVE</text>

            {/* Table Row 3 */}
            <rect x="270" y="300" width="475" height="50" rx="4" fill="#fff" stroke="#f1f5f9" strokeWidth="1" />
            <circle cx="300" cy="325" r="14" fill="#64748b" opacity="0.2" />
            <text x="325" y="330" fontFamily="sans-serif" fontSize="12" fontWeight="600" fill="#0f172a">Abena Osei</text>
            <text x="450" y="330" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#0f172a">$50.00</text>
            <rect x="580" y="315" width="70" height="20" rx="10" fill="#fee2e2" />
            <text x="590" y="329" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#b91c1c">CANCELLED</text>

            {/* Quick Chart area */}
            <rect x="270" y="365" width="475" height="85" rx="6" fill="#fafafa" stroke="#f1f5f9" />
            <path d="M 290 430 Q 380 380 470 410 T 650 380" fill="none" stroke="#ff6700" strokeWidth="2.5" />
            <text x="290" y="390" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">MONTHLY RETENTION TREND</text>
          </svg>
        </div>
      );

    case "visual_form_builder":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#f1f5f9]">
            {/* Top Bar Builder */}
            <rect x="0" y="0" width="800" height="60" fill="#fff" />
            <line x1="0" y1="60" x2="800" y2="60" stroke="#e2e8f0" strokeWidth="2" />
            <text x="30" y="36" fontFamily="'Space Grotesk', sans-serif" fontSize="18" fontWeight="bold" fill="#2d0d01">Donation Form Builder</text>
            <rect x="680" y="15" width="90" height="30" rx="15" fill="#ff6700" />
            <text x="705" y="34" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#fff">PUBLISH</text>

            {/* Sidebar Elements */}
            <rect x="20" y="80" width="220" height="400" rx="8" fill="#fff" stroke="#e2e8f0" />
            <text x="40" y="115" fontFamily="sans-serif" fontSize="13" fontWeight="bold" fill="#64748b">FORM FIELDS</text>

            {/* Draggable fields */}
            <rect x="40" y="140" width="180" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="50" y="153" width="10" height="10" fill="#ff6700" />
            <text x="70" y="163" fontFamily="sans-serif" fontSize="12" fontWeight="500" fill="#334155">Donor Name</text>

            <rect x="40" y="186" width="180" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="50" y="199" width="10" height="10" fill="#ff6700" />
            <text x="70" y="209" fontFamily="sans-serif" fontSize="12" fontWeight="500" fill="#334155">Email Address</text>

            <rect x="40" y="232" width="180" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" />
            <rect x="50" y="245" width="10" height="10" fill="#ff6700" />
            <text x="70" y="255" fontFamily="sans-serif" fontSize="12" fontWeight="500" fill="#334155">Donation Goal</text>

            <rect x="40" y="278" width="180" height="36" rx="6" fill="#fcfcfc" stroke="#2d0d01" strokeDasharray="3" />
            <text x="70" y="300" fontFamily="sans-serif" fontSize="12" fontWeight="500" fill="#2d0d01">+ Custom Field</text>

            {/* Form Canvas Area */}
            <rect x="260" y="80" width="510" height="400" rx="8" fill="#fff" stroke="#e2e8f0" />
            <rect x="290" y="110" width="450" height="320" rx="6" fill="#fafafa" stroke="#cbd5e1" strokeDasharray="4" />
            
            {/* Visual Form Elements Inside Preview */}
            <rect x="320" y="140" width="390" height="45" rx="6" fill="#fff" stroke="#e2e8f0" />
            <text x="340" y="167" fontFamily="sans-serif" fontSize="12" fill="#94a3b8">First Name &amp; Last Name</text>

            <rect x="320" y="195" width="390" height="45" rx="6" fill="#fff" stroke="#e2e8f0" />
            <text x="340" y="222" fontFamily="sans-serif" fontSize="12" fill="#94a3b8">Email Address</text>

            {/* Donation Grid inside Form */}
            <text x="320" y="270" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">CHOOSE DONATION AMOUNT</text>
            <rect x="320" y="285" width="80" height="40" rx="6" fill="#fff" stroke="#cbd5e1" />
            <text x="345" y="310" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#64748b">$10</text>
            
            <rect x="410" y="285" width="80" height="40" rx="6" fill="#ff6700" />
            <text x="435" y="310" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#fff">$25</text>

            <rect x="500" y="285" width="80" height="40" rx="6" fill="#fff" stroke="#cbd5e1" />
            <text x="525" y="310" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#64748b">$50</text>

            <rect x="590" y="285" width="120" height="40" rx="6" fill="#fff" stroke="#cbd5e1" />
            <text x="615" y="310" fontFamily="sans-serif" fontSize="12" fill="#94a3b8">Custom Amt</text>

            {/* Submit Button */}
            <rect x="320" y="350" width="390" height="45" rx="22.5" fill="#ff6700" />
            <text x="475" y="378" fontFamily="'Space Grotesk', sans-serif" fontSize="14" fontWeight="bold" fill="#fff">DONATE NOW</text>
          </svg>
        </div>
      );

    case "techeventghana":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#0a0706]">
            {/* Header branding */}
            <text x="40" y="55" fontFamily="'Space Grotesk', sans-serif" fontSize="24" fontWeight="bold" fill="#fff">TechEventGhana</text>
            <rect x="650" y="35" width="110" height="26" rx="13" fill="#ff6700" />
            <text x="670" y="52" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#fff">SUBMIT EVENT</text>

            {/* Pills filters */}
            <rect x="40" y="90" width="80" height="26" rx="13" fill="#ff6700" />
            <text x="60" y="107" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#fff">All Events</text>

            <rect x="130" y="90" width="100" height="26" rx="13" fill="#ffffff15" />
            <text x="148" y="107" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#fff">Design</text>

            <rect x="240" y="90" width="120" height="26" rx="13" fill="#ffffff15" />
            <text x="258" y="107" fontFamily="sans-serif" fontSize="11" fontWeight="600" fill="#fff">Web Dev</text>

            {/* Card 1 */}
            <rect x="40" y="140" width="230" height="280" rx="12" fill="#161211" stroke="#ffffff10" strokeWidth="1" />
            <rect x="40" y="140" width="230" height="130" rx="12" fill="#ff6700" opacity="0.3" />
            <text x="60" y="195" fontFamily="'Space Grotesk', sans-serif" fontSize="20" fontWeight="bold" fill="#fff">DevFest Accra</text>
            <rect x="55" y="240" width="60" height="18" rx="4" fill="#ff6700" />
            <text x="65" y="253" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#fff">DEC 2026</text>
            <text x="60" y="300" fontFamily="sans-serif" fontSize="14" fontWeight="600" fill="#fff">DevFest Accra 2026</text>
            <text x="60" y="330" fontFamily="sans-serif" fontSize="12" fill="#a0a0a0">Accra Digital Center • Free</text>
            <rect x="60" y="365" width="100" height="30" rx="6" fill="#fff" />
            <text x="75" y="384" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#000">Get Ticket</text>

            {/* Card 2 */}
            <rect x="285" y="140" width="230" height="280" rx="12" fill="#161211" stroke="#ffffff10" strokeWidth="1" />
            <rect x="285" y="140" width="230" height="130" rx="12" fill="#4f46e5" opacity="0.3" />
            <text x="305" y="195" fontFamily="'Space Grotesk', sans-serif" fontSize="20" fontWeight="bold" fill="#fff">FiDCon '26</text>
            <rect x="300" y="240" width="60" height="18" rx="4" fill="#4f46e5" />
            <text x="310" y="253" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#fff">NOV 2026</text>
            <text x="305" y="300" fontFamily="sans-serif" fontSize="14" fontWeight="600" fill="#fff">Future In Design Conf</text>
            <text x="305" y="330" fontFamily="sans-serif" fontSize="12" fill="#a0a0a0">Esther's Loft • Paid</text>
            <rect x="305" y="365" width="100" height="30" rx="6" fill="#ffffff15" />
            <text x="320" y="384" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#fff">View Event</text>

            {/* Card 3 */}
            <rect x="530" y="140" width="230" height="280" rx="12" fill="#161211" stroke="#ffffff10" strokeWidth="1" />
            <rect x="530" y="140" width="230" height="130" rx="12" fill="#14b8a6" opacity="0.3" />
            <text x="550" y="195" fontFamily="'Space Grotesk', sans-serif" fontSize="20" fontWeight="bold" fill="#fff">Figma Meet</text>
            <rect x="545" y="240" width="60" height="18" rx="4" fill="#14b8a6" />
            <text x="555" y="253" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#fff">JUL 2026</text>
            <text x="550" y="300" fontFamily="sans-serif" fontSize="14" fontWeight="600" fill="#fff">Figma Accra Meetup</text>
            <text x="550" y="330" fontFamily="sans-serif" fontSize="12" fill="#a0a0a0">Meltwater School • Free</text>
            <rect x="550" y="365" width="100" height="30" rx="6" fill="#ffffff15" />
            <text x="565" y="384" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#fff">View Event</text>
          </svg>
        </div>
      );

    case "ghana_will_work":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#f8fafc]">
            {/* Header */}
            <rect x="0" y="0" width="800" height="60" fill="#0f172a" />
            <text x="30" y="36" fontFamily="'Space Grotesk', sans-serif" fontSize="18" fontWeight="bold" fill="#fff">Ghana Will Work</text>

            <rect x="520" y="15" width="250" height="30" rx="4" fill="#1e293b" />
            <text x="540" y="34" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#e2e8f0">NATIONAL EXPENDITURE VISUALS</text>

            {/* Core Stats */}
            <rect x="30" y="85" width="230" height="90" rx="6" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <text x="50" y="115" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">TOTAL BUDGET ANALYZED</text>
            <text x="50" y="155" fontFamily="'Space Grotesk', sans-serif" fontSize="24" fontWeight="bold" fill="#ef4444">GHS 128,335,856,120</text>

            <rect x="280" y="85" width="235" height="90" rx="6" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <text x="300" y="115" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">ALLOCATION EFFICIENCY</text>
            <text x="300" y="155" fontFamily="'Space Grotesk', sans-serif" fontSize="24" fontWeight="bold" fill="#eab308">41.6% Optimal</text>

            <rect x="535" y="85" width="235" height="90" rx="6" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <text x="555" y="115" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">PROPOSED GAINS</text>
            <text x="555" y="155" fontFamily="'Space Grotesk', sans-serif" fontSize="24" fontWeight="bold" fill="#22c55e">GHS 8,920,011,100</text>

            {/* Vertical Bar Chart Comparison */}
            <rect x="30" y="200" width="740" height="270" rx="8" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <text x="60" y="235" fontFamily="'Space Grotesk', sans-serif" fontSize="15" fontWeight="bold" fill="#0f172a">Spending Comparison (Actual vs Proposed)</text>

            {/* Bar group 1 - Administration */}
            <rect x="180" y="270" width="30" height="150" fill="#ef4444" rx="4" />
            <rect x="215" y="320" width="30" height="100" fill="#22c55e" rx="4" />
            <text x="180" y="445" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">State Admin</text>

            {/* Bar group 2 - Education */}
            <rect x="360" y="350" width="30" height="70" fill="#ef4444" rx="4" />
            <rect x="395" y="250" width="30" height="170" fill="#22c55e" rx="4" />
            <text x="375" y="445" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">Education</text>

            {/* Bar group 3 - Healthcare */}
            <rect x="540" y="370" width="30" height="50" fill="#ef4444" rx="4" />
            <rect x="575" y="260" width="30" height="160" fill="#22c55e" rx="4" />
            <text x="555" y="445" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#64748b">Healthcare</text>
          </svg>
        </div>
      );

    case "boldeshift":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#2d0d01]">
            <rect x="0" y="0" width="800" height="500" fill="#130400" />
            
            {/* Minimal abstract grid */}
            <line x1="100" y1="0" x2="100" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="200" y1="0" x2="200" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="300" y1="0" x2="300" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="400" y1="0" x2="400" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="500" y1="0" x2="500" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="600" y1="0" x2="600" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="700" y1="0" x2="700" y2="500" stroke="#ff6700" strokeWidth="1" opacity="0.1" />

            <line x1="0" y1="100" x2="800" y2="100" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="0" y1="200" x2="800" y2="200" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="0" y1="300" x2="800" y2="300" stroke="#ff6700" strokeWidth="1" opacity="0.1" />
            <line x1="0" y1="400" x2="800" y2="400" stroke="#ff6700" strokeWidth="1" opacity="0.1" />

            {/* Bold Brutalist Typo Card */}
            <rect x="80" y="80" width="640" height="340" rx="16" fill="#2d0d01" stroke="#ff6700" strokeWidth="4" />
            <text x="130" y="160" fontFamily="'Space Grotesk', sans-serif" fontSize="48" fontWeight="bold" fill="#fff">A Home for Africa's</text>
            <text x="130" y="225" fontFamily="'Space Grotesk', sans-serif" fontSize="56" fontWeight="bold" fill="#ff6700">Boldest Doers.</text>
            
            <text x="130" y="295" fontFamily="sans-serif" fontSize="15" fill="#ffd4bd" opacity="0.8" width="500">
              An invite-only community where creatives, designers, engineers,
            </text>
            <text x="130" y="320" fontFamily="sans-serif" fontSize="15" fill="#ffd4bd" opacity="0.8" width="500">
              and bold builders collaborate to drive actual national impact in Ghana.
            </text>

            <rect x="130" y="355" width="130" height="36" rx="18" fill="#ff6700" />
            <text x="160" y="378" fontFamily="'Space Grotesk', sans-serif" fontSize="13" fontWeight="bold" fill="#fff">Join Us ↗</text>
          </svg>
        </div>
      );

    case "mentorship_program":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#fef08a]">
            {/* Abstract warm blobs background */}
            <circle cx="150" cy="150" r="120" fill="#fde047" />
            <circle cx="580" cy="350" r="180" fill="#facc15" opacity="0.8" />

            <rect x="100" y="60" width="600" height="380" rx="16" fill="#fff" stroke="#eab308" strokeWidth="3" />
            
            {/* Header design */}
            <text x="150" y="125" fontFamily="'Space Grotesk', sans-serif" fontSize="16" fontWeight="bold" fill="#ca8a04">PORTFOLIO COACHING</text>
            <text x="150" y="175" fontFamily="'Space Grotesk', sans-serif" fontSize="38" fontWeight="bold" fill="#854d0e">3 Months Mentorship</text>

            {/* Video participants representation (mock grid) */}
            <rect x="150" y="210" width="500" height="150" rx="8" fill="#1e293b" />
            <text x="170" y="235" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#94a3b8">LIVE WEEKLY REVIEW CLASS</text>

            {/* Mentees Heads */}
            <rect x="170" y="255" width="80" height="80" rx="4" fill="#3f3f46" />
            <circle cx="210" cy="285" r="15" fill="#fde047" />
            <text x="180" y="325" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#fff">Ama O.</text>

            <rect x="260" y="255" width="80" height="80" rx="4" fill="#3f3f46" />
            <circle cx="300" cy="285" r="15" fill="#ff6700" />
            <text x="270" y="325" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#fff">Ekow A.</text>

            <rect x="350" y="255" width="80" height="80" rx="4" fill="#3f3f46" />
            <circle cx="390" cy="285" r="15" fill="#34d399" />
            <text x="360" y="325" fontFamily="sans-serif" fontSize="9" fontWeight="bold" fill="#fff">Kofi D.</text>

            {/* Mentor Head (Active) */}
            <rect x="500" y="230" width="130" height="110" rx="6" fill="#ff6700" stroke="#fef08a" strokeWidth="2" />
            <text x="515" y="325" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#fff">Jeffrey (Mentor)</text>

            {/* Footer stamp */}
            <rect x="150" y="380" width="160" height="30" rx="15" fill="#854d0e" />
            <text x="175" y="400" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#fff">Equipping Leaders</text>
          </svg>
        </div>
      );

    case "thedsgnjunkies":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#4f46e5]">
            <rect x="0" y="0" width="800" height="500" fill="#4c1d95" />
            <circle cx="400" cy="250" r="300" fill="url(#violet-grad)" />

            <defs>
              <linearGradient id="violet-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#4c1d95" />
                <stop offset="50%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#ff6700" />
              </linearGradient>
            </defs>

            {/* Bold typography and logo design */}
            <text x="180" y="240" fontFamily="'Space Grotesk', sans-serif" fontSize="48" fontWeight="bold" fill="#fff">theDsgnJunkies</text>
            <text x="180" y="300" fontFamily="'Space Grotesk', sans-serif" fontSize="36" fontWeight="semibold" fill="#fde047">Design Community</text>

            {/* Social card representation */}
            <rect x="180" y="350" width="440" height="60" rx="30" fill="#ffffff15" stroke="#ffffff20" strokeWidth="1" />
            <text x="210" y="385" fontFamily="sans-serif" fontSize="13" fontWeight="bold" fill="#fff">350+ MEMEBER GROUP</text>
            
            <circle cx="580" cy="380" r="16" fill="#fde047" />
            <path d="M 575 380 L 585 380 M 581 376 L 585 380 L 581 384" fill="none" stroke="#2d0d01" strokeWidth="2.5" />
          </svg>
        </div>
      );

    case "fidcon_conference":
      return (
        <div className={containerClass}>
          <svg viewBox="0 0 800 500" className="w-full h-full bg-[#000]">
            {/* Dramatic Brutalist Yellow logo */}
            <rect x="150" y="100" width="500" height="300" fill="#111" rx="12" stroke="#facc15" strokeWidth="2" />
            
            <text x="210" y="240" fontFamily="'Space Grotesk', sans-serif" fontSize="96" fontWeight="bold" fill="#facc15" letterSpacing="2">FID</text>
            <text x="210" y="330" fontFamily="'Space Grotesk', sans-serif" fontSize="96" fontWeight="bold" fill="#facc15" letterSpacing="2">CON</text>

            {/* Ribbon banner overlay */}
            <rect x="420" y="270" width="190" height="24" rx="4" fill="#ff6700" />
            <text x="440" y="286" fontFamily="sans-serif" fontSize="10" fontWeight="bold" fill="#fff">ACCRA DESIGN SUMMIT</text>
          </svg>
        </div>
      );

    default:
      return (
        <div className={`${containerClass} bg-gradient-to-br from-brown-dark/15 to-brown-muted/10 flex items-center justify-center`}>
          <span className="font-mono text-xs text-brown-muted uppercase tracking-wider">{type.replace("_", " ")}</span>
        </div>
      );
  }
};
