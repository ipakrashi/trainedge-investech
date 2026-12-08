// src/pages/demos/DemoCalendar.jsx
import { useState, useEffect, useCallback } from 'react'
import api from '../../api/axios'
import LeadActivityPanel from '../../components/leads/LeadActivityPanel'
import DemoReviewModal from '../../components/demos/DemoReviewModal'
import {
	FiCalendar,
	FiClock,
	FiUser,
	FiMonitor,
	FiPhone,
	FiFilter,
	FiGrid,
	FiList,
	FiStar,
	FiEye,
} from 'react-icons/fi'

const DemoCalendar = () => {
	const [demos, setDemos] = useState([])
	const [users, setUsers] = useState([])
	const [isLoading, setIsLoading] = useState(true)

	// View Mode Toggle: 'cards' or 'table'
	const [viewMode, setViewMode] = useState('cards')

	// Review Modal State
	const [selectedDemoForReview, setSelectedDemoForReview] = useState(null)

	// Auth & Roles
	const userInfoString = localStorage.getItem('userInfo')
	const userInfo = userInfoString ? JSON.parse(userInfoString) : null
	const roleName = (
		userInfo?.role?.name ||
		userInfo?.role ||
		''
	).toLowerCase()
	const isAdmin = roleName === 'admin'

	// Filters
	const [statusFilter, setStatusFilter] = useState('SCHEDULED')
	const [startDate, setStartDate] = useState('')
	const [endDate, setEndDate] = useState('')
	const [assigneeFilter, setAssigneeFilter] = useState('All')

	// Interaction State
	const [activeLead, setActiveLead] = useState(null)

	const fetchDemos = useCallback(async () => {
		try {
			setIsLoading(true)

			// Build Query Params dynamically
			let url = `/demos/sessions?status=${statusFilter}`

			if (startDate) {
				url += `&startDate=${startDate}`
			}
			if (endDate) {
				url += `&endDate=${endDate}`
			}
			if (isAdmin && assigneeFilter !== 'All') {
				url += `&assignedTo=${assigneeFilter}`
			}

			const { data } = await api.get(url)
			setDemos(data.data || [])

			// Fetch users for admin filter dropdown
			if (isAdmin && users.length === 0) {
				const usersRes = await api.get('/users')
				setUsers(usersRes.data.data || usersRes.data || [])
			}
		} catch (error) {
			console.error('Failed to fetch demos', error)
		} finally {
			setIsLoading(false)
		}
	}, [
		statusFilter,
		startDate,
		endDate,
		assigneeFilter,
		isAdmin,
		users.length,
	])

	useEffect(() => {
		fetchDemos()
	}, [fetchDemos])

	const handlePanelClose = () => {
		setActiveLead(null)
		fetchDemos()
	}

	const handleClearFilters = () => {
		setStatusFilter('All')
		setStartDate('')
		setEndDate('')
		setAssigneeFilter('All')
	}

	return (
		<div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col h-[calc(100vh-64px)]'>
			<div className='mb-6 shrink-0 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4'>
				<div>
					<h1 className='text-2xl font-bold text-gray-900 dark:text-slate-100'>
						Demo Calendar & Reviews
					</h1>
					<p className='text-sm text-gray-500 dark:text-slate-400 mt-1'>
						Track scheduled meetings, platform walkthroughs, and
						audit client reviews.
					</p>
				</div>

				{/* View Mode & Layout Controls (Hidden on mobile screens) */}
				<div className='hidden sm:flex items-center gap-2 bg-white dark:bg-slate-900 p-1 rounded-lg border border-gray-200 dark:border-slate-800 shadow-sm'>
					<button
						onClick={() => setViewMode('cards')}
						className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
							viewMode === 'cards'
								? 'bg-purple-600 text-white'
								: 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
						}`}
					>
						<FiGrid /> Card View
					</button>
					<button
						onClick={() => setViewMode('table')}
						className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
							viewMode === 'table'
								? 'bg-purple-600 text-white'
								: 'text-gray-600 dark:text-slate-300 hover:bg-gray-50 dark:hover:bg-slate-800'
						}`}
					>
						<FiList /> Granular Table
					</button>
				</div>
			</div>

			{/* Dynamic Filter Band */}
			<div className='bg-white dark:bg-slate-900 p-4 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 flex flex-wrap gap-5 items-center mb-6 shrink-0'>
				<div className='flex items-center gap-2 text-gray-500 dark:text-slate-400 font-medium text-sm'>
					<FiFilter /> Filters:
				</div>

				<select
					value={statusFilter}
					onChange={(e) => setStatusFilter(e.target.value)}
					className='border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:ring-blue-500 outline-none bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200'
				>
					<option value='SCHEDULED'>Upcoming / Scheduled</option>
					<option value='COMPLETED'>Completed</option>
					<option value='CANCELLED'>Cancelled</option>
					<option value='All'>All Statuses</option>
				</select>

				<div className='flex items-center gap-2'>
					<label className='text-xs font-medium text-gray-500 dark:text-slate-400'>
						From:
					</label>
					<input
						type='date'
						value={startDate}
						onChange={(e) => setStartDate(e.target.value)}
						className='border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:ring-blue-500 outline-none text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 dark:[color-scheme:dark]'
					/>
				</div>

				<div className='flex items-center gap-2'>
					<label className='text-xs font-medium text-gray-500 dark:text-slate-400'>
						To:
					</label>
					<input
						type='date'
						value={endDate}
						onChange={(e) => setEndDate(e.target.value)}
						className='border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:ring-blue-500 outline-none text-gray-700 dark:text-slate-200 bg-white dark:bg-slate-800 dark:[color-scheme:dark]'
					/>
				</div>

				{isAdmin && (
					<div className='flex items-center gap-2 md:ml-auto'>
						<select
							value={assigneeFilter}
							onChange={(e) => setAssigneeFilter(e.target.value)}
							className='border border-gray-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-sm focus:ring-blue-500 outline-none bg-white dark:bg-slate-800 text-gray-700 dark:text-slate-200'
						>
							<option value='All'>All Sales Reps</option>
							{users.map((u) => (
								<option key={u._id} value={u._id}>
									{u.firstName} {u.lastName}
								</option>
							))}
						</select>
					</div>
				)}

				{/* Clear Filters Button */}
				<button
					onClick={handleClearFilters}
					className={`text-sm font-medium transition-colors ${
						statusFilter !== 'SCHEDULED' ||
						startDate ||
						endDate ||
						assigneeFilter !== 'All'
							? 'text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 underline cursor-pointer'
							: 'text-gray-300 dark:text-slate-600 cursor-not-allowed'
					} ${!isAdmin && 'md:ml-auto'}`}
					disabled={
						statusFilter === 'SCHEDULED' &&
						!startDate &&
						!endDate &&
						assigneeFilter === 'All'
					}
				>
					Clear Filters
				</button>
			</div>

			<div className='flex-1 min-h-0 overflow-y-auto pb-8'>
				{isLoading ? (
					<div className='flex items-center justify-center h-full'>
						<div className='animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 dark:border-blue-400'></div>
					</div>
				) : demos.length === 0 ? (
					<div className='bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-dashed border-gray-300 dark:border-slate-700 py-16 text-center h-full flex flex-col items-center justify-center'>
						<FiCalendar className='mx-auto h-12 w-12 text-gray-300 dark:text-slate-600 mb-3' />
						<h3 className='text-sm font-medium text-gray-900 dark:text-slate-100'>
							No demos found
						</h3>
						<p className='text-sm text-gray-500 dark:text-slate-400 mt-1'>
							Try adjusting your filters to see more results.
						</p>
					</div>
				) : viewMode === 'table' ? (
					/* --- GRANULAR TABLE VIEW (Desktop Only) --- */
					<div className='bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 overflow-hidden'>
						<div className='overflow-x-auto'>
							<table className='w-full text-left border-collapse'>
								<thead>
									<tr className='bg-gray-50 dark:bg-slate-800/60 text-gray-900 dark:text-slate-200 text-xs uppercase tracking-wider border-b border-gray-100 dark:border-slate-800'>
										<th className='px-6 py-3 font-bold'>
											Date & Time
										</th>
										<th className='px-6 py-3 font-bold'>
											Lead Name
										</th>
										<th className='px-6 py-3 font-bold'>
											Topic
										</th>
										<th className='px-6 py-3 font-bold'>
											Assigned Rep
										</th>
										<th className='px-6 py-3 font-bold'>
											Status
										</th>
										<th className='px-6 py-3 font-bold'>
											Rating
										</th>
										<th className='px-6 py-3 text-right font-bold'>
											Actions
										</th>
									</tr>
								</thead>
								<tbody className='divide-y divide-gray-100 dark:divide-slate-800 text-sm'>
									{demos.map((demo) => {
										const dateObj = new Date(
											demo.scheduledDate,
										)
										return (
											<tr
												key={demo._id}
												className='hover:bg-gray-50 dark:hover:bg-slate-800/60 transition-colors'
											>
												<td className='px-6 py-4 whitespace-nowrap text-gray-700 dark:text-slate-300 font-medium'>
													{dateObj.toLocaleDateString(
														'en-IN',
														{
															month: 'short',
															day: 'numeric',
														},
													)}{' '}
													@{' '}
													{dateObj.toLocaleTimeString(
														'en-IN',
														{
															hour: '2-digit',
															minute: '2-digit',
														},
													)}
												</td>
												<td className='px-6 py-4'>
													<div className='font-semibold text-gray-900 dark:text-slate-100'>
														{demo.lead?.fullName ||
															'Unknown'}
													</div>
													<div className='text-xs text-gray-500 dark:text-slate-400'>
														{demo.lead?.phone ||
															'No phone'}
													</div>
												</td>
												<td className='px-6 py-4 text-gray-800 dark:text-slate-200'>
													{demo.demoMaster?.title ||
														'Custom Walkthrough'}
												</td>
												<td className='px-6 py-4 text-gray-600 dark:text-slate-400'>
													{demo.assignedTo?.firstName}{' '}
													{demo.assignedTo?.lastName}
												</td>
												<td className='px-6 py-4'>
													<span
														className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
															demo.status ===
															'COMPLETED'
																? 'bg-green-100 text-green-700 dark:bg-green-950/60 dark:text-green-300'
																: demo.status ===
																	  'CANCELLED'
																	? 'bg-red-100 text-red-700 dark:bg-red-950/60 dark:text-red-300'
																	: 'bg-purple-100 text-purple-700 dark:bg-purple-950/60 dark:text-purple-300'
														}`}
													>
														{demo.status}
													</span>
												</td>
												<td className='px-6 py-4 whitespace-nowrap'>
													{demo.rating ? (
														<div className='flex items-center gap-1 font-bold text-gray-900 dark:text-slate-100'>
															<FiStar className='text-amber-400 fill-amber-400 h-4 w-4' />
															{demo.rating} / 5
														</div>
													) : (
														<span className='text-xs text-gray-400 dark:text-slate-500'>
															-
														</span>
													)}
												</td>
												<td className='px-6 py-4 text-right space-x-2 whitespace-nowrap'>
													<button
														onClick={() =>
															setSelectedDemoForReview(
																demo,
															)
														}
														className='inline-flex items-center gap-1 bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 hover:bg-purple-100 dark:hover:bg-purple-900/60 border border-transparent dark:border-purple-800/60 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors'
													>
														<FiEye className='h-3.5 w-3.5' />{' '}
														Review & Share
													</button>
												</td>
											</tr>
										)
									})}
								</tbody>
							</table>
						</div>
					</div>
				) : (
					/* --- CARD VIEW (Default for Mobile & Desktop Card Mode) --- */
					<div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-4'>
						{demos.map((demo) => {
							const dateObj = new Date(demo.scheduledDate)
							const isCompleted = demo.status === 'COMPLETED'
							const isCancelled = demo.status === 'CANCELLED'

							return (
								<div
									key={demo._id}
									className={`bg-white dark:bg-slate-900 rounded-xl shadow-sm border overflow-hidden transition-all hover:shadow-md ${
										isCompleted || isCancelled
											? 'border-gray-200 dark:border-slate-800 hover:border-gray-400 dark:hover:border-slate-700 opacity-90'
											: 'border-gray-200 dark:border-slate-800 hover:border-purple-300 dark:hover:border-purple-700/70'
									}`}
								>
									<div
										onClick={() => setActiveLead(demo.lead)}
										className={`${isCompleted || isCancelled ? 'bg-gray-50 dark:bg-slate-800/60 border-gray-200 dark:border-slate-800' : 'bg-purple-50 dark:bg-purple-950/30 border-purple-100 dark:border-purple-900/50'} px-5 py-4 border-b flex justify-between items-start cursor-pointer`}
									>
										<div>
											<div
												className={`text-xs font-bold uppercase tracking-wider mb-1 ${isCompleted || isCancelled ? 'text-gray-500 dark:text-slate-400' : 'text-purple-600 dark:text-purple-400'}`}
											>
												{dateObj.toLocaleDateString(
													'en-IN',
													{
														weekday: 'short',
														month: 'short',
														day: 'numeric',
													},
												)}
											</div>
											<div className='text-lg font-black text-gray-900 dark:text-slate-100 flex items-center gap-2'>
												<FiClock
													className={
														isCompleted ||
														isCancelled
															? 'text-gray-400 dark:text-slate-500'
															: 'text-purple-500 dark:text-purple-400'
													}
												/>
												{dateObj.toLocaleTimeString(
													'en-IN',
													{
														hour: '2-digit',
														minute: '2-digit',
													},
												)}
											</div>
										</div>
										<div className='flex flex-col items-end gap-1'>
											<span
												className={`${isCompleted || isCancelled ? 'bg-gray-200 dark:bg-slate-800 text-gray-700 dark:text-slate-300' : 'bg-purple-100 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300'} text-xs font-bold px-2.5 py-1 rounded-md`}
											>
												{
													demo.demoMaster
														?.durationMinutes
												}{' '}
												mins
											</span>
											{isCompleted && (
												<div className='flex items-center gap-1 mt-1'>
													{demo.rating ? (
														<span className='inline-flex items-center gap-1 bg-amber-50 dark:bg-amber-950/60 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded text-xs font-bold border border-amber-200 dark:border-amber-800/60'>
															<FiStar className='fill-amber-400 text-amber-400 h-3 w-3' />
															{demo.rating}/5
														</span>
													) : (
														<span className='text-[10px] font-bold text-green-600 dark:text-green-400 uppercase tracking-wider'>
															Completed
														</span>
													)}
												</div>
											)}
											{isCancelled && (
												<span className='text-[10px] font-bold text-red-600 dark:text-red-400 uppercase tracking-wider'>
													Cancelled
												</span>
											)}
										</div>
									</div>
									<div
										onClick={() => setActiveLead(demo.lead)}
										className='p-5 space-y-4 cursor-pointer'
									>
										<div>
											<div className='text-xs text-gray-500 dark:text-slate-400 mb-1 flex items-center gap-1'>
												<FiUser /> Lead Name
											</div>
											<div className='font-semibold text-gray-900 dark:text-slate-100'>
												{demo.lead?.fullName ||
													'Unknown Lead'}
											</div>
											<div className='text-sm text-gray-500 dark:text-slate-400 flex items-center gap-1 mt-0.5'>
												<FiPhone className='text-xs' />{' '}
												{demo.lead?.phone || 'No phone'}
											</div>
										</div>
										<div>
											<div className='text-xs text-gray-500 dark:text-slate-400 mb-1 flex items-center gap-1'>
												<FiMonitor /> Demo Topic
											</div>
											<div className='font-medium text-gray-800 dark:text-slate-200 text-sm'>
												{demo.demoMaster?.title ||
													'Custom Walkthrough'}
											</div>
										</div>
									</div>
									<div className='bg-gray-50 dark:bg-slate-800/60 px-5 py-3 border-t border-gray-100 dark:border-slate-800 flex justify-between items-center text-xs'>
										<span className='text-gray-500 dark:text-slate-400'>
											Assigned to:{' '}
											<strong className='text-gray-700 dark:text-slate-200'>
												{demo.assignedTo?.firstName}{' '}
												{demo.assignedTo?.lastName}
											</strong>
										</span>
										<button
											onClick={(e) => {
												e.stopPropagation()
												setSelectedDemoForReview(demo)
											}}
											className='text-purple-600 dark:text-purple-400 hover:text-purple-800 dark:hover:text-purple-300 font-bold flex items-center gap-1'
										>
											<FiEye /> Review & Share
										</button>
									</div>
								</div>
							)
						})}
					</div>
				)}
			</div>

			<LeadActivityPanel
				isOpen={!!activeLead}
				lead={activeLead}
				onClose={handlePanelClose}
			/>

			<DemoReviewModal
				isOpen={!!selectedDemoForReview}
				onClose={() => setSelectedDemoForReview(null)}
				demo={selectedDemoForReview}
			/>
		</div>
	)
}

export default DemoCalendar
