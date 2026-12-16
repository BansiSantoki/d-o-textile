import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRightIcon } from 'lucide-react';
import { applications } from '../../data/content';
import { SectionHeading } from '../SectionHeading';
import { Tilt3DCard } from '../Tilt3DCard';
import { useInquiry } from '../../contexts/InquiryContext';
import { EASE } from '../../utils/motion';

export function ApplicationsSection() {
  const reduce = useReducedMotion();
  const { openInquiry } = useInquiry();

  return (
    <section className="border-y border-white/10 bg-[#161616] py-12 text-white sm:py-16" aria-labelledby="applications-heading">
      <div className="mx-auto max-w-shell px-5 sm:px-8">
        <SectionHeading
          eyebrow="End Applications"
          title={<span id="applications-heading">Where our fabrics are used</span>}
          description="Constructions developed for these end uses. If your application isn’t listed, brief us — most requirements can be developed."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {applications.map((app, i) => (
            <motion.div
              key={app.name}
              initial={{ opacity: 0, y: reduce ? 0 : 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.06 }}
              transition={{ duration: 0.5, ease: EASE, delay: Math.min(i, 5) * 0.05 }}
              className="h-full"
            >
              <Tilt3DCard intensity={5}>
                <button
                  type="button"
                  onClick={() =>
                    openInquiry({
                      product: `${app.name} fabric requirement`,
                      message: `Application: ${app.name}`,
                    })
                  }
                  className="group relative flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1d1d1d] p-4 text-left shadow-card transition-all duration-500 hover:border-gold/50 hover:shadow-lift"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-tl-[36px] rounded-br-[36px] bg-[#141414]">
                    <img
                      src={app.image}
                      alt={`${app.name} fabric application`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
                    />
                  </div>
                  <div className="flex flex-1 items-start justify-between gap-4 pt-5 px-2 pb-2">
                    <div className="transition-transform duration-500 group-hover:translate-x-1">
                      <h3 className="font-display text-xl leading-tight text-white">{app.name}</h3>
                      <p className="mt-1.5 text-[0.84rem] leading-relaxed text-[#bbbbbb]">{app.description}</p>
                    </div>
                    <ArrowUpRightIcon className="mt-1 h-4 w-4 shrink-0 -translate-x-1 text-white/50 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-gold-light group-hover:opacity-100" />
                  </div>
                </button>
              </Tilt3DCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
