import { confirmAlert } from 'react-confirm-alert' // Import
import 'react-confirm-alert/src/react-confirm-alert.css'

export const Confirm = (
  title: string,
  message: string,
  onConfirm: () => void
) => {
  confirmAlert({
    customUI: ({ onClose }) => {
      return (
        <div className='rounded-md bg-white p-4 shadow-lg'>
          <h1 className='text-lg font-bold'>{title}</h1>
          <p className='text-sm'>{message}</p>
          <div className='mt-4 flex justify-end'>
            <button
              className='rounded-md bg-red-500 px-4 py-1 text-white'
              onClick={() => {
                onConfirm()
                onClose()
              }}
            >
              Yes
            </button>
            <button
              className='ml-2 rounded-md bg-gray-500 px-4 py-1 text-white'
              onClick={onClose}
            >
              No
            </button>
          </div>
        </div>
      )
    },
  })
}
