// // src/components/StudentLayout.jsx
// import React from "react";
// import Link from "next/link";

// const StudentLayout = ({ children }) => {
//   return (
//     <div className="flex min-h-screen bg-gray-50">
//       {/* Sidebar */}
//       <aside className="w-64 bg-green-800 text-white p-6 space-y-6 hidden md:block">
//         <div className="text-2xl font-bold mb-4">GAU-GradeView</div>
//         <nav className="space-y-4">
//           <Link href="/dashboard/view-grades" className="block hover:text-yellow-300">
//             📄 View Grades
//           </Link>
//           <Link href="/dashboard/report-missing" className="block hover:text-yellow-300">
//             📥 Report Missing Marks
//           </Link>
//           <Link href="/dashboard/summary" className="block hover:text-yellow-300">
//             📊 GPA Summary
//           </Link>
//           <Link href="/dashboard/download" className="block hover:text-yellow-300">
//             📁 Download Transcript
//           </Link>
//           <Link href="/dashboard/profile" className="block hover:text-yellow-300">
//             👤 Profile
//           </Link>
//           <Link href="/login" className="block hover:text-yellow-300">
//             🚪 Logout
//           </Link>
//         </nav>
//       </aside>

//       {/* Main content */}
//       <main className="flex-1 p-6 md:p-10">
//         {children}
//       </main>
//     </div>
//   );
// };

// export default StudentLayout;
