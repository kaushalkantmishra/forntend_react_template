import { Link } from "react-router-dom"

export default function TopBar() {
    return (
        <div className='flex bg-[#99B37C] text-white text-xs py-2 px-6 space-x-4'>
            <div className="flex-initial">Government of India</div>
            <div className="flex-initial border-l border-l-white"></div>
            {/* <div className="flex-initial">Ministry of personnel, Public Grievances</div> */}
            <div className="flex-1 flex justify-end space-x-2">
                <Link to={'/grievance'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Home</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/citizen-testimonials'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Testimonials</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/citizen-faq'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">FAQ</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/citizen-review'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Review</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/citizen-track-complaint'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Track</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/privacy-policy'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Privacy Policy</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/citizen-complaint-search'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Complain Search</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/citizen/citizen-complaint-form'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Complain</span></Link>
                <div className="flex-initial border-l border-l-white"></div>

                <Link to={'/grievance/auth/citizen-login'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Citizen Login</span></Link>
                <div className="flex-initial border-l border-l-white"></div>
                <Link to={'/grievance/auth/login'}><span className="cursor-pointer hover:bg-white hover:text-gray-800 px-2 rounded-lg">Admin Login</span></Link>

            </div>
        </div>
    )
}

