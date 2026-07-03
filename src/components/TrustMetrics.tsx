import React from 'react';
import { motion } from 'motion/react';

export const TrustMetrics: React.FC = () => {
  return (
    <section className="bg-white border-b border-neutral-100 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-3 gap-8 max-w-2xl mx-auto text-center"
        >
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-neutral-950 text-2xl sm:text-3xl">46K+</span>
            <span className="text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">Followers</span>
          </div>
          <div className="flex flex-col items-center border-x border-neutral-150 px-4">
            <span className="font-display font-black text-neutral-950 text-2xl sm:text-3xl">100%</span>
            <span className="text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">Qualité</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="font-display font-black text-neutral-950 text-2xl sm:text-3xl">58</span>
            <span className="text-[10px] sm:text-xs text-neutral-400 font-bold uppercase tracking-widest mt-1">Wilayas</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
