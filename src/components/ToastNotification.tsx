import { Bounce, toast } from 'react-toastify';
import { getRandomMessage } from '@/utils/messages';

export const toastNotificationEmpty = () => {
  toast.warning(getRandomMessage('empty'), {
    position: 'bottom-right',
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    theme: 'colored',
    progress: undefined,
    closeButton: false,
    className: "custom-toast",
    transition: Bounce,
  });
};

export const toastNotificationError = () => {
  toast.error(getRandomMessage('invalid'), {
    position: 'bottom-right',
    autoClose: 5000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    theme: 'colored',
    progress: undefined,
    closeButton: false,
    className: "custom-toast",
    transition: Bounce,
  });
};
