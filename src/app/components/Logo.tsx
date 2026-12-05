import { motion } from 'motion/react';

export function Logo() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative flex items-center justify-center group"
    >
      <div className="relative w-9 h-9">
        {/* Background Glow */}
        <div className="absolute inset-0 bg-[#20bfa8]/25 blur-lg rounded-full group-hover:bg-[#9be3d6]/35 transition-colors" />

        <svg
          viewBox="0 0 100 100"
          className="w-full h-full relative z-10 drop-shadow-[0_0_8px_rgba(32,191,168,0.45)]"
        >
          {/* Main "A" geometric structure */}
          <motion.path
            d="M50 15 L85 85 H70 L50 40 L30 85 H15 L50 15Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="4.5"
            className="text-[#9be3d6]"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: 'easeInOut' }}
          />

          {/* Inner accent crossbar */}
          <motion.path
            d="M35 70 H65"
            stroke="currentColor"
            strokeWidth="4.5"
            className="text-[#20bfa8]"
            strokeLinecap="round"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.5 }}
          />

          {/* Data Nodes */}
          {[
            { cx: 50, cy: 15 },
            { cx: 15, cy: 85 },
            { cx: 85, cy: 85 },
            { cx: 50, cy: 40 },
          ].map((node, i) => (
            <motion.circle
              key={i}
              cx={node.cx}
              cy={node.cy}
              r="3.8"
              className="fill-white"
              initial={{ scale: 0 }}
              animate={{ scale: [1, 1.25, 1] }}
              transition={{
                delay: 1.3 + i * 0.1,
                duration: 2.2,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Pulse connection */}
          <motion.path
            d="M50 15 L50 40"
            stroke="currentColor"
            strokeWidth="1.8"
            className="text-[#9be3d6]/60"
            strokeDasharray="2 4"
            animate={{ strokeDashoffset: [0, -10] }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        </svg>
      </div>
    </motion.div>
  );
}
