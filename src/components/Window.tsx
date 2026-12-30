import React, { useRef, useState } from 'react';
import Draggable from 'react-draggable';
import { WindowState } from '../types/portfolio';
import { soundFx } from '../utils/soundEffects';

interface WindowProps {
  windowState: WindowState;
  isActive: boolean;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximize: () => void;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

export const Window: React.FC<WindowProps> = ({
  windowState,
  isActive,
  onFocus,
  onClose,
  onMinimize,
  onMaximize,
  icon,
  children,
}) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  const [windowPosition, setWindowPosition] = useState(windowState.position);

  if (!windowState.isOpen || windowState.isMinimized) {
    return null;
  }

  const { isMaximized } = windowState;

  const DraggableComponent = Draggable as unknown as React.ComponentType<any>;

  return (
    <DraggableComponent
      nodeRef={nodeRef}
      handle=".title-bar"
      bounds="parent"
      disabled={isMaximized}
      position={isMaximized ? { x: 0, y: 0 } : windowPosition}
      onStart={() => {
        onFocus();
        soundFx.playClick();
      }}
      onDrag={(_event: unknown, data: { x: number; y: number }) => {
        if (!isMaximized) setWindowPosition({ x: data.x, y: data.y });
      }}
    >
      <div
        ref={nodeRef}
        onClick={onFocus}
        style={{
          zIndex: windowState.zIndex,
          position: 'absolute',
          ...(isMaximized
            ? {
                top: 0,
                left: 0,
                right: 0,
                bottom: '36px',
                width: '100%',
                height: 'calc(100% - 36px)',
              }
            : {
                width: `${windowState.size.width}px`,
                height: `${windowState.size.height}px`,
                maxWidth: '96vw',
                maxHeight: 'calc(92vh - 36px)',
              }),
        }}
        className={`window flex flex-col ${isActive ? 'active-win shadow-2xl' : 'inactive-win opacity-95'} transition-shadow duration-150 animate-in fade-in zoom-in-95`}
      >
        {/* Title Bar (Draggable handle) */}
        <div className="title-bar cursor-move select-none flex items-center justify-between">
          <div className="title-bar-text flex items-center gap-1.5 truncate">
            {icon && <span className="shrink-0">{icon}</span>}
            <span className="truncate">{windowState.title}</span>
          </div>

          <div className="title-bar-controls flex items-center shrink-0">
            <button
              type="button"
              className="win98-control-btn"
              aria-label="Minimize"
              title="Minimize"
              onClick={(e) => {
                e.stopPropagation();
                soundFx.playClick();
                onMinimize();
              }}
            >
              <span className="win98-control-glyph win98-minimize-glyph" aria-hidden="true">_</span>
            </button>
            <button
              type="button"
              className="win98-control-btn"
              aria-label={isMaximized ? "Restore" : "Maximize"}
              title={isMaximized ? "Restore" : "Maximize"}
              onClick={(e) => {
                e.stopPropagation();
                soundFx.playClick();
                onMaximize();
              }}
            >
              <span className="win98-control-glyph" aria-hidden="true">{isMaximized ? "❐" : "□"}</span>
            </button>
            <button
              type="button"
              className="win98-control-btn win98-close-btn"
              aria-label="Close"
              title="Close"
              onClick={(e) => {
                e.stopPropagation();
                soundFx.playClick();
                onClose();
              }}
            >
              <span className="win98-control-glyph win98-close-glyph" aria-hidden="true">×</span>
            </button>
          </div>
        </div>

        {/* Window Content Body */}
        <div className="window-body flex-1 overflow-hidden flex flex-col min-h-0 bg-[#c0c0c0] m-1 p-0.5 border border-t-[#808080] border-l-[#808080] border-r-white border-b-white">
          {children}
        </div>
      </div>
    </DraggableComponent>
  );
};
