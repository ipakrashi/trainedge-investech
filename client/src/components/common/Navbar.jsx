import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import {
	FiMenu,
	FiX,
	FiUser,
	FiSettings,
	FiChevronDown,
	FiUsers,
	FiBook,
	FiShield,
	FiTarget,
	FiLayers,
	FiTrendingUp,
	FiRefreshCcw,
	FiClock,
	FiDollarSign,
	FiCreditCard,
	FiMonitor,
	FiFileText,
	FiBriefcase,
	FiSun,
	FiMoon,
} from 'react-icons/fi'
import LogoutButton from '../common/LogoutButton'
import BackupButton from './BackupButton'
import { useTheme } from '../../context/ThemeContext'

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false)
	const [isAdminOpen, setIsAdminOpen] = useState(false)
	const { theme, toggleTheme } = useTheme()

	const toggleMenu = () => setIsOpen(!isOpen)

	const userInfoString = localStorage.getItem('userInfo')
	const userInfo = userInfoString ? JSON.parse(userInfoString) : null
	const displayName = userInfo?.firstName || 'Profile'
	const userRole = (
		userInfo?.role?.name ||
		userInfo?.role ||
		''
	).toLowerCase()

	const isAdmin = userRole === 'admin'
	const isFaculty = userRole === 'faculty'
	const isSales = userRole === 'sales'
	const isAccounts = userRole === 'accounts'

	const navClass = ({ isActive }) =>
		isActive
			? 'text-blue-600 dark:text-blue-400 font-semibold block py-2 md:py-0 whitespace-nowrap'
			: 'text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors block py-2 md:py-0 whitespace-nowrap'

	// Shared styling for the Role Badge (Desktop & Mobile)
	const roleBadgeClass = `font-semibold px-2.5 py-0.5 xl:px-3 xl:py-1 rounded-2xl border text-xs xl:text-sm ${
		isAdmin
			? 'text-purple-700 bg-purple-50 border-purple-200 dark:text-purple-300 dark:bg-purple-950/50 dark:border-purple-800/60'
			: isSales
				? 'text-blue-700 bg-blue-50 border-blue-200 dark:text-blue-300 dark:bg-blue-950/50 dark:border-blue-800/60'
				: isFaculty
					? 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-950/50 dark:border-amber-800/60'
					: isAccounts
						? 'text-green-700 bg-green-50 border-green-200 dark:text-green-300 dark:bg-green-950/50 dark:border-green-800/60'
						: 'text-gray-700 bg-gray-50 border-gray-200 dark:text-slate-300 dark:bg-slate-800 dark:border-slate-700'
	}`

	// Helper for Megamenu Link Styling
	const MegaMenuLink = ({ to, icon: Icon, label, colorClass = 'blue' }) => {
		const colorStyles = {
			blue: 'hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 group-hover:text-blue-600 dark:group-hover:text-blue-400 group-hover:bg-blue-100 dark:group-hover:bg-blue-900/50',
			green: 'hover:text-green-600 dark:hover:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 group-hover:text-green-600 dark:group-hover:text-green-400 group-hover:bg-green-100 dark:group-hover:bg-green-900/50',
			purple: 'hover:text-purple-600 dark:hover:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-950/40 group-hover:text-purple-600 dark:group-hover:text-purple-400 group-hover:bg-purple-100 dark:group-hover:bg-purple-900/50',
			orange: 'hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 group-hover:text-orange-600 dark:group-hover:text-orange-400 group-hover:bg-orange-100 dark:group-hover:bg-orange-900/50',
		}

		const classes = colorStyles[colorClass].split(' ')

		return (
			<Link
				to={to}
				onClick={() => setIsAdminOpen(false)}
				className={`group flex items-center gap-3 px-3 py-2 text-sm text-gray-600 dark:text-slate-300 rounded-lg transition-all duration-200 ${classes[0]} ${classes[1]} ${classes[2]} ${classes[3]}`}
			>
				<div
					className={`bg-gray-50 dark:bg-slate-800 text-gray-400 dark:text-slate-400 p-1.5 rounded-md transition-colors ${classes[4]} ${classes[5]} ${classes[6]} ${classes[7]}`}
				>
					<Icon className='text-base' />
				</div>
				<span className='font-medium'>{label}</span>
			</Link>
		)
	}

	return (
		<nav className='bg-white dark:bg-slate-900 shadow-sm border-b border-gray-200 dark:border-slate-800 w-full sticky top-0 z-50 transition-colors duration-200'>
			<div className='max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8'>
				<div className='flex items-center justify-between gap-6 xl:gap-8 h-16'>
					{/* Left Section: Brand Logo & User Welcome Message */}
					<div className='flex items-center space-x-4 xl:space-x-6 shrink-0'>
						<Link
							to='/'
							className='text-lg font-bold text-blue-700 dark:text-blue-400 tracking-tight flex items-center shrink-0'
						>
							<img
								src={'/Logo_final-NOBG.png'}
								alt='Logo'
								className='w-14 xl:w-15'
							/>
						</Link>
						<div className='hidden lg:flex items-center text-gray-600 dark:text-slate-300 border-l border-gray-200 dark:border-slate-700 pl-4 xl:pl-6 shrink-0'>
							<FiUser className='text-lg xl:text-xl mr-2 text-gray-700 dark:text-slate-300 shrink-0' />
							<span className='whitespace-nowrap'>
								<span className={roleBadgeClass}>
									Welcome, {displayName}
								</span>
							</span>
						</div>
					</div>

					{/* Right Section: Navigation Links, Admin Megamenu & Logout */}
					<div className='hidden md:flex items-center space-x-3.5 xl:space-x-6'>
						<div className='flex space-x-3.5 xl:space-x-6 items-center text-[13px] xl:text-sm font-medium'>
							<NavLink to='/' className={navClass}>
								Dashboard
							</NavLink>

							{(isAdmin || isSales) && (
								<>
									<NavLink to='/leads' className={navClass}>
										Leads
									</NavLink>

									{/* Visible only on large screens and above (lg:block, hidden on md and below) */}
									<NavLink
										to='/pipeline'
										className={({ isActive }) =>
											`${
												isActive
													? 'text-blue-600 dark:text-blue-400 font-semibold'
													: 'text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors'
											} hidden lg:block py-2 md:py-0 whitespace-nowrap`
										}
									>
										Pipeline
									</NavLink>

									<NavLink
										to='/demos/calendar'
										className={navClass}
									>
										Demos
									</NavLink>
								</>
							)}

							{(isAdmin || isFaculty) && (
								<>
									<NavLink
										to='/students'
										className={navClass}
									>
										Students
									</NavLink>
									<NavLink to='/batches' className={navClass}>
										Batches
									</NavLink>
								</>
							)}

							{(isAdmin || isSales || isAccounts) && (
								<NavLink to='/reports' className={navClass}>
									Reports
								</NavLink>
							)}
						</div>

						{/* Admin / Accounts Dropdown Trigger */}
						{(isAdmin || isAccounts) && (
							<div className='relative shrink-0'>
								<button
									onClick={() => setIsAdminOpen(!isAdminOpen)}
									className='flex items-center gap-1 px-2.5 xl:px-3 py-2 text-[13px] xl:text-sm font-medium text-gray-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 focus:outline-none whitespace-nowrap'
								>
									<FiSettings className='text-gray-500 dark:text-slate-400' />
									{isAdmin ? 'Admin' : 'Finance'}
									<FiChevronDown
										className={`transition-transform duration-200 ${isAdminOpen ? 'rotate-180' : ''}`}
									/>
								</button>

								{/* Dropdown Panels */}
								{isAdminOpen && (
									<div
										className={`absolute right-0 mt-2 bg-white dark:bg-slate-900 rounded-xl shadow-2xl border border-gray-100 dark:border-slate-800 z-50 transform origin-top-right transition-all ${isAdmin ? 'w-[750px]' : 'w-64'}`}
									>
										{isAdmin ? (
											/* --- THE ADMIN MEGAMENU --- */
											<div className='grid grid-cols-3 gap-8 p-6'>
												{/* Column 1: Operations */}
												<div>
													<h3 className='text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-2'>
														Operational Workflow
													</h3>
													<div className='space-y-1'>
														<MegaMenuLink
															to='/admin/pending-students'
															icon={FiClock}
															label='Map Pending Students'
															colorClass='orange'
														/>
														<MegaMenuLink
															to='/batches'
															icon={FiUsers}
															label='Manage Batches'
															colorClass='blue'
														/>
														<MegaMenuLink
															to='/admin/exams'
															icon={FiFileText}
															label='Exam Master'
															colorClass='blue'
														/>
													</div>
												</div>

												{/* Column 2: Finance */}
												<div>
													<h3 className='text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-2'>
														Financial Controls
													</h3>
													<div className='space-y-1'>
														<MegaMenuLink
															to='/admin/payments'
															icon={FiDollarSign}
															label='Fee Payments'
															colorClass='green'
														/>
														<MegaMenuLink
															to='/admin/payment-modes'
															icon={FiCreditCard}
															label='Manage Payment Modes'
															colorClass='green'
														/>
														<MegaMenuLink
															to='/admin/partner-payouts'
															icon={FiDollarSign}
															label='Partner Payouts'
															colorClass='green'
														/>
													</div>
												</div>

												{/* Column 3: System */}
												<div>
													<h3 className='text-[10px] font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-gray-100 dark:border-slate-800 pb-2'>
														System Management
													</h3>
													<div className='space-y-1'>
														<MegaMenuLink
															to='/admin/demo-master'
															icon={FiMonitor}
															label='Manage Demos'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/users'
															icon={FiUsers}
															label='Manage Staff'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/channel-partners'
															icon={FiBriefcase}
															label='Manage Partners'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/reassign'
															icon={FiRefreshCcw}
															label='Reassign Leads'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/courses'
															icon={FiBook}
															label='Manage Courses'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/roles'
															icon={FiShield}
															label='Manage Roles'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/sources'
															icon={FiTarget}
															label='Manage Sources'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/statuses'
															icon={FiLayers}
															label='Manage Statuses'
															colorClass='purple'
														/>
														<MegaMenuLink
															to='/admin/experiences'
															icon={FiTrendingUp}
															label='Manage Experiences'
															colorClass='purple'
														/>
													</div>
												</div>
											</div>
										) : (
											/* --- ACCOUNTS ONLY DROPDOWN --- */
											<div className='py-2 px-2'>
												<div className='px-3 py-2 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider border-b border-gray-50 dark:border-slate-800 mb-1'>
													Financial Controls
												</div>
												<MegaMenuLink
													to='/admin/payments'
													icon={FiDollarSign}
													label='Fee Payments'
													colorClass='green'
												/>
											</div>
										)}
									</div>
								)}
							</div>
						)}

						{/* Theme Toggle Button (Desktop) */}
						<button
							type='button'
							onClick={toggleTheme}
							aria-label='Toggle Theme'
							title={
								theme === 'dark'
									? 'Switch to Light Mode'
									: 'Switch to Dark Mode'
							}
							className='p-2 rounded-lg text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors focus:outline-none shrink-0'
						>
							{theme === 'dark' ? (
								<FiSun className='text-lg text-amber-400' />
							) : (
								<FiMoon className='text-lg' />
							)}
						</button>

						{/* Insert Desktop Backup Button Here */}
						{isAdmin && (
							<div className='shrink-0'>
								<BackupButton />
							</div>
						)}
						<div className='shrink-0'>
							<LogoutButton />
						</div>
					</div>

					{/* Mobile Menu Toggle & Theme Buttons */}
					<div className='md:hidden flex items-center gap-1'>
						<button
							type='button'
							onClick={toggleTheme}
							aria-label='Toggle Theme'
							className='p-2 rounded-lg text-gray-600 dark:text-slate-300 hover:bg-gray-100 dark:hover:bg-slate-800 focus:outline-none'
						>
							{theme === 'dark' ? (
								<FiSun className='text-xl text-amber-400' />
							) : (
								<FiMoon className='text-xl' />
							)}
						</button>
						<button
							onClick={toggleMenu}
							className='text-gray-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 focus:outline-none p-2'
						>
							{isOpen ? (
								<FiX className='text-2xl' />
							) : (
								<FiMenu className='text-2xl' />
							)}
						</button>
					</div>
				</div>
			</div>

			{/* Mobile Navigation Menu Drawer */}
			{isOpen && (
				<div className='md:hidden bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-slate-800 shadow-2xl absolute w-full left-0 z-50 max-h-[calc(100vh-4rem)] overflow-y-auto'>
					{/* Sticky Welcome Header with Dynamic Colors */}
					<div className='sticky top-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm z-20 px-4 py-4 border-b border-gray-100 dark:border-slate-800 shadow-sm flex items-center justify-between'>
						<div className='flex items-center'>
							<FiUser className='text-xl mr-2 text-gray-700 dark:text-slate-300' />
							<span className={roleBadgeClass}>
								Welcome, {displayName}
							</span>
						</div>
					</div>

					<div className='px-4 pt-4 pb-24 space-y-1 flex flex-col'>
						<NavLink
							to='/'
							onClick={toggleMenu}
							className={navClass}
						>
							Dashboard
						</NavLink>

						{(isAdmin || isSales) && (
							<>
								<NavLink
									to='/leads'
									onClick={toggleMenu}
									className={navClass}
								>
									Leads
								</NavLink>

								{/* Note: Pipeline intentionally omitted on small/mobile screens */}

								<NavLink
									to='/demos/calendar'
									onClick={toggleMenu}
									className={navClass}
								>
									Demos
								</NavLink>
							</>
						)}

						{(isAdmin || isFaculty) && (
							<>
								<NavLink
									to='/students'
									onClick={toggleMenu}
									className={navClass}
								>
									Students
								</NavLink>
								<NavLink
									to='/batches'
									onClick={toggleMenu}
									className={navClass}
								>
									Batches
								</NavLink>
							</>
						)}

						{(isAdmin || isSales || isAccounts) && (
							<NavLink
								to='/reports'
								onClick={toggleMenu}
								className={navClass}
							>
								Reports
							</NavLink>
						)}

						{isAdmin || isAccounts ? (
							<>
								<div className='border-t border-gray-100 dark:border-slate-800 my-2 pt-2'>
									<span className='px-1 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider'>
										Controls & Finance
									</span>
								</div>
								<Link
									to='/admin/payments'
									onClick={toggleMenu}
									className='flex items-center gap-3 px-3 py-2 text-sm text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 font-medium rounded-lg transition-colors'
								>
									<FiDollarSign /> Fee Payments
								</Link>
								{isAdmin && (
									<>
										<Link
											to='/admin/payment-modes'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiCreditCard /> Manage Payment
											Modes
										</Link>
										<Link
											to='/admin/partner-payouts'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950/40 font-medium rounded-lg transition-colors'
										>
											<FiDollarSign /> Partner Payouts
										</Link>
										<Link
											to='/batches'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-slate-800 font-medium rounded-lg transition-colors'
										>
											<FiUsers /> Manage Batches
										</Link>
										<Link
											to='/admin/pending-students'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 font-medium rounded-lg transition-colors'
										>
											<FiClock /> Map Pending Students
										</Link>

										<div className='border-t border-gray-100 dark:border-slate-800 my-2 pt-2'>
											<span className='px-1 text-xs font-bold text-gray-400 dark:text-slate-500 uppercase tracking-wider'>
												System Management
											</span>
										</div>
										<Link
											to='/admin/demo-master'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiMonitor /> Manage Demos
										</Link>
										<Link
											to='/admin/users'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiUsers /> Manage Staff
										</Link>
										<Link
											to='/admin/channel-partners'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiBriefcase /> Manage Partners
										</Link>
										<Link
											to='/admin/reassign'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiRefreshCcw /> Reassign Leads
										</Link>
										<Link
											to='/admin/courses'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiBook /> Manage Courses
										</Link>
										<Link
											to='/admin/exams'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiFileText /> Exam Master
										</Link>
										<Link
											to='/admin/roles'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiShield /> Manage Roles
										</Link>
										<Link
											to='/admin/sources'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiTarget /> Manage Sources
										</Link>
										<Link
											to='/admin/statuses'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiLayers /> Manage Statuses
										</Link>
										<Link
											to='/admin/experiences'
											onClick={toggleMenu}
											className='flex items-center gap-3 px-3 py-2 text-sm text-gray-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 hover:text-blue-700 dark:hover:text-blue-400 rounded-lg transition-colors'
										>
											<FiTrendingUp /> Manage Experiences
										</Link>
									</>
								)}
							</>
						) : null}

						<div className='border-t border-gray-100 dark:border-slate-800 my-4 pt-3'>
							{/* Insert Mobile Backup Button Here */}
							{isAdmin && (
								<div className='mb-4 px-2'>
									<BackupButton />
								</div>
							)}
							<LogoutButton />
						</div>
					</div>
				</div>
			)}
		</nav>
	)
}

export default Navbar
