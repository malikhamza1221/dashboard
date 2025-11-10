import { Users as UsersIcon, Mail, Phone } from "lucide-react";

const users = [
  { id: 1, name: "John Doe", email: "john@example.com", phone: "+1 555 111 0001", role: "Admin" },
  { id: 2, name: "Sarah Khan", email: "sarah@example.com", phone: "+1 555 111 0002", role: "Customer" },
  { id: 3, name: "Ali Raza", email: "ali@example.com", phone: "+1 555 111 0003", role: "Manager" },
  { id: 4, name: "Ayesha Ali", email: "ayesha@example.com", phone: "+1 555 111 0004", role: "Customer" },
  { id: 5, name: "David Smith", email: "david@example.com", phone: "+1 555 111 0005", role: "Admin" },
  { id: 6, name: "Emma Brown", email: "emma@example.com", phone: "+1 555 111 0006", role: "Customer" },
  { id: 7, name: "Michael Lee", email: "michael@example.com", phone: "+1 555 111 0007", role: "Manager" },
  { id: 8, name: "Sophia Clark", email: "sophia@example.com", phone: "+1 555 111 0008", role: "Customer" },
  { id: 9, name: "Daniel Wilson", email: "daniel@example.com", phone: "+1 555 111 0009", role: "Admin" },
  { id: 10, name: "Olivia Martinez", email: "olivia@example.com", phone: "+1 555 111 0010", role: "Customer" },
  { id: 11, name: "James Johnson", email: "james@example.com", phone: "+1 555 111 0011", role: "Manager" },
  { id: 12, name: "Isabella Davis", email: "isabella@example.com", phone: "+1 555 111 0012", role: "Customer" },
  { id: 13, name: "William Garcia", email: "william@example.com", phone: "+1 555 111 0013", role: "Admin" },
  { id: 14, name: "Mia Rodriguez", email: "mia@example.com", phone: "+1 555 111 0014", role: "Customer" },
  { id: 15, name: "Benjamin Hernandez", email: "benjamin@example.com", phone: "+1 555 111 0015", role: "Manager" },
  { id: 16, name: "Charlotte Lewis", email: "charlotte@example.com", phone: "+1 555 111 0016", role: "Customer" },
  { id: 17, name: "Alexander Walker", email: "alexander@example.com", phone: "+1 555 111 0017", role: "Admin" },
  { id: 18, name: "Amelia Hall", email: "amelia@example.com", phone: "+1 555 111 0018", role: "Customer" },
  { id: 19, name: "Ethan Allen", email: "ethan@example.com", phone: "+1 555 111 0019", role: "Manager" },
  { id: 20, name: "Harper Young", email: "harper@example.com", phone: "+1 555 111 0020", role: "Customer" },
];

export default function UsersPage() {
  return (
    <main className="p-2 sm:p-6 bg-gray-50 min-h-screen">
      {/* Heading */}
      <h2 className="text-lg sm:text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800">
        <UsersIcon className="text-indigo-600" /> User Management
      </h2>

      {/* Mobile-responsive Users List */}
      <div className="space-y-3">
        {users.map((user) => (
          <div
            key={user.id}
            className="bg-white p-3 sm:p-4 rounded-2xl shadow-sm sm:shadow flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 w-full">
              <span className="font-medium text-gray-700 sm:w-6">{user.id}</span>
              <span className="text-gray-800 sm:w-40">{user.name}</span>
              <span className="flex items-center gap-1 text-gray-600 sm:w-56 text-xs sm:text-sm">
                <Mail size={14} /> {user.email}
              </span>
              <span className="flex items-center gap-1 text-gray-600 sm:w-40 text-xs sm:text-sm">
                <Phone size={14} /> {user.phone}
              </span>
              <span className="text-xs sm:text-sm w-max bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-medium">
                {user.role}
              </span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
