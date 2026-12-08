// src/components/dashboard/FollowUpList.jsx
import { FiClock, FiPhoneCall } from 'react-icons/fi'

const FollowUpList = ({ tasks, onSelectLead }) => {
	return (
		<div className='bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 p-6 transition-colors duration-200'>
			<h3 className='font-bold text-gray-900 dark:text-slate-100 mb-4 flex items-center gap-2'>
				<FiClock className='text-orange-500 dark:text-orange-400' />{' '}
				Priority Follow-Ups
			</h3>
			<div className='space-y-3'>
				{tasks?.map((task) => (
					<div
						key={task._id}
						onClick={() => onSelectLead && onSelectLead(task)}
						className='p-3 bg-orange-50/50 dark:bg-orange-950/30 border border-orange-100 dark:border-orange-900/50 rounded-lg flex justify-between items-center cursor-pointer hover:bg-orange-100/70 dark:hover:bg-orange-950/50 hover:border-orange-200 dark:hover:border-orange-800/60 transition-colors group'
					>
						<div>
							<h4 className='font-semibold text-sm text-gray-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
								{task.fullName}
							</h4>
							<p className='text-xs text-gray-500 dark:text-slate-400 flex items-center gap-1 mt-0.5'>
								<FiPhoneCall className='text-gray-400 dark:text-slate-500' />{' '}
								{task.phone}
							</p>
						</div>
						<span className='text-[11px] font-bold bg-orange-100 dark:bg-orange-950/80 text-orange-700 dark:text-orange-300 border border-transparent dark:border-orange-800/60 px-2 py-1 rounded'>
							{new Date(task.nextFollowUpDate).toLocaleDateString(
								'en-IN',
								{ month: 'short', day: 'numeric' },
							)}
						</span>
					</div>
				))}
				{(!tasks || tasks.length === 0) && (
					<p className='text-sm text-gray-400 dark:text-slate-500 text-center py-6'>
						No pending follow-ups for today.
					</p>
				)}
			</div>
		</div>
	)
}

export default FollowUpList
