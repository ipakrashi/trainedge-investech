// src/components/common/StatusBadge.jsx

const StatusBadge = ({ status }) => {
	let colorClasses =
		'bg-gray-100 text-gray-700 border-gray-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'

	switch (status) {
		case 'NEW':
			colorClasses =
				'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/60'
			break
		case 'CONTACTED':
			colorClasses =
				'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-950/60 dark:text-yellow-300 dark:border-yellow-800/60'
			break
		case 'QUALIFIED':
			colorClasses =
				'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/60'
			break
		case 'DEMO_SCHEDULED':
			colorClasses =
				'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/60'
			break
		case 'DEMO_ATTENDED':
			colorClasses =
				'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/60'
			break
		case 'ENROLLED':
			colorClasses =
				'bg-green-50 text-green-700 border-green-200 dark:bg-green-950/60 dark:text-green-300 dark:border-green-800/60'
			break
		case 'LOST':
			colorClasses =
				'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/60'
			break
		case 'JUNK':
			colorClasses =
				'bg-gray-100 text-gray-700 border-gray-300 dark:bg-slate-800 dark:text-slate-300 dark:border-slate-700'
			break
		default:
			break
	}

	return (
		<span
			className={`px-2.5 py-1 rounded-full text-xs font-medium border whitespace-nowrap ${colorClasses}`}
		>
			{status ? status.replace('_', ' ') : 'UNKNOWN'}
		</span>
	)
}

export default StatusBadge
