import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'

const UserLayout = () => {
	return (
		<div className='min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-200'>
			{/* HEADER */}
			<Navbar />
			{/* MAIN CONTENT */}
			<main className='flex-1'>
				<Outlet />
			</main>
			{/* FOOTER */}
			<Footer />
		</div>
	)
}

export default UserLayout
