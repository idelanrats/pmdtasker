
import Button from '../../../components/base/Button';

interface TimerControlsProps {
  isRunning: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export default function TimerControls({ 
  isRunning, 
  onStart, 
  onPause, 
  onReset 
}: TimerControlsProps) {
  return (
    <div className="flex justify-center gap-4 mb-8">
      {!isRunning ? (
        <Button onClick={onStart} size="lg" className="min-w-24">
          <i className="ri-play-fill mr-2"></i>
          Start
        </Button>
      ) : (
        <Button onClick={onPause} size="lg" variant="secondary" className="min-w-24">
          <i className="ri-pause-fill mr-2"></i>
          Pause
        </Button>
      )}
      
      <Button onClick={onReset} size="lg" variant="danger" className="min-w-24">
        <i className="ri-refresh-line mr-2"></i>
        Reset
      </Button>
    </div>
  );
}
