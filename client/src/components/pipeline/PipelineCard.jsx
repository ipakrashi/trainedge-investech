import { FiClock, FiPhone } from 'react-icons/fi'

const PipelineCard = ({ lead, onDragStart, onClick }) => {
	const isDraggable = lead.status !== 'LOST'

	return (
		<div
			draggable={isDraggable}
			onDragStart={
				isDraggable ? (e) => onDragStart(e, lead._id) : undefined
			}
			onClick={() => onClick(lead)}
			className={`bg-white dark:bg-slate-900 p-4 rounded-lg shadow-sm border transition-all ${
				isDraggable
					? 'border-gray-200 dark:border-slate-800 cursor-grab active:cursor-grabbing hover:border-blue-300 dark:hover:border-blue-500/60 hover:shadow-md'
					: 'border-red-100 dark:border-red-900/50 cursor-pointer opacity-75 grayscale-[0.2]'
			}`}
		>
			<div className='flex justify-between items-start mb-2'>
				<h4
					className={`font-semibold text-sm truncate pr-2 ${isDraggable ? 'text-gray-900 dark:text-slate-100' : 'text-gray-600 dark:text-slate-400 line-through'}`}
				>
					{lead.fullName}
				</h4>
				<span className='text-xs font-bold text-gray-700 dark:text-slate-200 bg-gray-50 dark:bg-slate-800 px-2 py-1 rounded border border-gray-100 dark:border-slate-700'>
					₹{lead.estimatedValue || 0}
				</span>
			</div>

			<div className='text-xs text-gray-500 dark:text-slate-400 mb-3 truncate'>
				{lead.interestedCourses && lead.interestedCourses.length > 0
					? lead.interestedCourses
							.map((c) => c.courseTitle)
							.join(', ')
					: 'No course specified'}
			</div>

			{!isDraggable && lead.lostReason && (
				<div className='text-[10px] text-red-600 dark:text-red-300 bg-red-50 dark:bg-red-950/50 border border-transparent dark:border-red-800/50 p-1.5 rounded mb-2 font-medium truncate'>
					{lead.lostReason}
				</div>
			)}

			<div className='flex justify-between items-center text-[10px] text-gray-400 dark:text-slate-500 mt-3 pt-3 border-t border-gray-50 dark:border-slate-800'>
				<div className='flex items-center gap-1 truncate'>
					<FiPhone className='shrink-0' />
					<span className='truncate'>{lead.phone}</span>
				</div>

				{lead.nextFollowUpDate && (
					<div className='flex items-center gap-1 text-orange-500 dark:text-orange-300 shrink-0 ml-2 bg-orange-50 dark:bg-orange-950/60 border border-transparent dark:border-orange-800/60 px-1.5 py-0.5 rounded'>
						<FiClock />
						<span>
							{new Date(lead.nextFollowUpDate).toLocaleDateString(
								'en-IN',
								{ month: 'short', day: 'numeric' },
							)}
						</span>
					</div>
				)}
			</div>
		</div>
	)
}

export default PipelineCard
