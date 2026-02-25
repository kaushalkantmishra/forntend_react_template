import { useApi } from '@/hooks/useCustomQuery'
import { legalApi } from '@/lib'
import { CheckCircleIcon } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import moment from 'moment'

export default function TopBar({ notificationSide, notificationType }: any) {
  const notification = useApi<any>({
    api: `${legalApi.getUserNotification}?notificationSide=${notificationSide}&notificationType=${notificationType}`,
    key: 'notificationRecentUpdates',
    options: {
      enabled: true,
    },
  })

  return (
    <div>
      {notification?.data?.data?.docs.map((item: any) => (
        <div className='relative mb-2 flex cursor-pointer items-start rounded-lg border border-gray-200 bg-white p-4 shadow-md'>
          <CheckCircleIcon className='h-6 w-6 text-green-500' />
          <div className='ml-3'>
            <p className='font-semibold text-gray-900'>{item?.title}</p>
            <p className='text-gray-600'>{item?.description}</p>
          </div>

          <Badge
            className='absolute bottom-0 right-0 text-xs'
            variant='outline'
          >
            {moment(item?.createdAt).format('DD-MM-YYYY hh:mm a')}
          </Badge>
        </div>
      ))}
    </div>
  )
}
