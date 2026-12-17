import { memo } from 'react';
import CropCard from '../../components/CropCard';

// The original CropCard depends only on its `crop` prop and its own state, so
// it can be wrapped as it is. This works only if `crop` is the same object on
// every render — see the useMemo() in pages/Marketplace.jsx.
const MemoCropCard = memo(CropCard);

export default MemoCropCard;
