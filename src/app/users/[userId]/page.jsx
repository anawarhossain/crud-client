import { getUsersById } from "@/app/lib/data";


const UserDetailsPage = async({params}) => {
    const { userId } = await params;
    console.log(userId);

    const user = await getUsersById(userId)
    console.log(user)
    return (
      <div className="">
        <div className="flex items-center justify-center min-h-screen bg-linear-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 font-sans">
          {/* Card Container */}
          <div className="relative w-full max-w-sm overflow-hidden rounded-3xl bg-white/20 shadow-2xl backdrop-blur-lg border border-white/30">
            {/* Decorative Background Blobs */}
            <div className="absolute top-0 right-0 -mr-16 -mt-16 h-40 w-40 rounded-full bg-yellow-300/30 blur-3xl"></div>
            <div className="absolute bottom-0 left-0 -ml-16 -mb-16 h-40 w-40 rounded-full bg-blue-400/30 blur-3xl"></div>

            <div className="relative p-8 text-white">
              {/* Header Section */}
              <div className="flex justify-between items-start mb-6">
                <div className="h-14 w-14 rounded-2xl bg-linear-to-tr from-white/40 to-white/10 flex items-center justify-center border border-white/20 shadow-inner">
                  <span className="text-2xl font-bold italic">
                    {user.username.charAt(0).toUpperCase()}
                  </span>
                </div>
                <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-white/20 border border-white/30 rounded-full">
                  {user.role}
                </span>
              </div>

              {/* User Information */}
              <div className="space-y-1">
                <h2 className="text-3xl font-extrabold tracking-tight">
                  {user.username}
                </h2>
                <p className="text-white/80 font-medium truncate">
                  {user.email}
                </p>
              </div>

              {/* Glass Divider */}
              <div className="my-6 h-px w-full bg-linear-to-r from-transparent via-white/40 to-transparent"></div>

              {/* ID & Actions */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 group">
                  <div className="p-2 rounded-lg bg-black/10 group-hover:bg-black/20 transition-colors">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                      />
                    </svg>
                  </div>
                  <span className="text-[10px] font-mono text-white/60 uppercase tracking-tighter">
                    Record ID: {user._id}
                  </span>
                </div>

                <button className="mt-4 w-full py-3 rounded-xl bg-white text-indigo-600 font-bold shadow-lg hover:bg-indigo-50 transition-all active:scale-95">
                  Edit Permissions
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
};

export default UserDetailsPage;