
export default function ProfilePage() {
    return (
        <div className="w-dvw h-dvh bg-black flex justify-center items-center gap-15 flex-col ">
            <div className="group flex justify-center items-center gap-15 flex-col">
                <label htmlFor="profile" className="group-focus-within:text-green-500">Profile</label>
                <input type="text" name="" id="" className="bg-gray-900 text-white border-2 border-gray-700 rounded-lg p-3 outline-none focus:border-green-500 transition-all duration-300 shadow-lg focus:shadow-green-500/20" />
            </div>
        </div>
    )
}