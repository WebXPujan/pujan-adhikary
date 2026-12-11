"use client";

import { useState } from 'react';
import { motion } from 'framer-motion';
import { NavBarDemo } from '@/components/NavBarDemo';
import Footer from '@/components/Footer';
import { ClosingTiles } from '@/components/ui/closing-tiles-sphere';
import {
  Dialog,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { X } from 'lucide-react';
import * as DialogPrimitive from '@radix-ui/react-dialog';

const experiments = [
  {
    id: 'qeleo-1',
    label: 'GLT PRFL',
    title: 'Qeleo AI ecosystem',
    description: 'Four connected AI products designed for experimentation, conversation, model discovery, and developer integration.',
    image: '/qeleo-case-study/image1.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-2',
    label: 'CHT WKSP',
    title: 'Qeleo Chat',
    description: 'Keep different forms of AI interaction inside a familiar conversation workspace.',
    image: '/qeleo-case-study/image2.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-3',
    label: 'DEV HUB',
    title: 'Developer Hub',
    description: 'Give developers a clear starting point for understanding their workspace and operations.',
    image: '/qeleo-case-study/image4.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'qeleo-4',
    label: 'API EXPL',
    title: 'API Explorer',
    description: 'Support different ways of exploring an API in the same workspace.',
    image: '/qeleo-case-study/image6.png',
    link: '/project/qeleo',
    category: 'AI Product Design',
  },
  {
    id: 'dg-1',
    label: 'IA STRCT',
    title: 'Information Architecture',
    description: 'Organize learning around the student\'s goal with a structured five-branch system.',
    image: '/dg-case-study/information-architecture.png',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: 'dg-2',
    label: 'USR JRNY',
    title: 'User Journey',
    description: 'Map the complete student learning path from discovery to completion.',
    image: '/dg-case-study/user-journey.png',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: 'dg-3',
    label: 'PRS PING',
    title: 'Persona Research',
    description: 'Understanding the diverse learner types and their unique needs.',
    image: '/dg-case-study/persona.png',
    link: '/project/dg-learning',
    category: 'EdTech · E-learning',
  },
  {
    id: '7en-1',
    label: 'AGN PLAT',
    title: '7en.ai Platform',
    description: 'Multi-agent AI orchestration transformed into an intuitive control system.',
    image: '/7en-case-study/banner.png',
    link: '/project/7en',
    category: 'AI UX · Agentic AI',
  },
];

function CardDeck() {
  const [selectedExperiment, setSelectedExperiment] = useState<typeof experiments[0] | null>(null);
  const [previewOpen, setPreviewOpen] = useState(false);

  const closePreview = () => {
    setPreviewOpen(false);
  };

  const tiles = experiments.map(exp => ({
    src: exp.image,
    experiment: exp
  }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavBarDemo />

      <main className="relative">
        {/* Closing Tiles Section with Experiments - clickable tiles open modal */}
        <ClosingTiles
          title="Design in my Mind"
          ctaLabel=""
          ctaSub=""
          speed={1.3}
          boost={2.5}
          rows={13}
          fov={52}
          fill={1}
          background=""
          height="100vh"
          avatar={
            <div className="w-full h-full rounded-full overflow-hidden border border-white/20">
              <img 
                src="/lovable-uploads/pujan.png" 
                alt="Pujan Adhikary" 
                className="w-full h-full object-cover"
              />
            </div>
          }
          tiles={tiles}
          onTileClick={(experiment) => {
            if (experiment) {
              setSelectedExperiment(experiment);
              setPreviewOpen(true);
            }
          }}
        />
      </main>

      {/* Modal Preview */}
      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogPrimitive.Portal forceMount>
          {previewOpen && selectedExperiment && (
            <>
              <DialogPrimitive.Overlay forceMount asChild>
                <motion.div
                  className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </DialogPrimitive.Overlay>

              <DialogPrimitive.Content forceMount asChild>
                <motion.div
                  className="fixed inset-0 z-50 flex items-center justify-center p-6 outline-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={closePreview}
                >
                  <motion.div
                    className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-xl border border-border overflow-hidden"
                    initial={{ scale: 0.95 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0.95 }}
                    transition={{ duration: 0.3 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="max-h-[60vh] overflow-hidden bg-secondary/50">
                      <img
                        src={selectedExperiment.image}
                        alt={selectedExperiment.title}
                        className="w-full h-full object-contain"
                      />
                    </div>

                    <div className="p-6 md:p-8 overflow-y-auto max-h-[30vh]">
                      <DialogHeader className="gap-3 text-left mb-4">
                        <p className="text-xs uppercase tracking-widest text-muted-foreground">
                          {selectedExperiment.label}
                        </p>
                        <DialogTitle className="font-playfair text-2xl font-light leading-tight sm:text-3xl">
                          {selectedExperiment.title}
                        </DialogTitle>
                        <DialogDescription className="max-w-3xl text-base leading-7 text-foreground">
                          {selectedExperiment.description}
                        </DialogDescription>
                        <p className="text-xs text-muted-foreground pt-2">
                          {selectedExperiment.category}
                        </p>
                      </DialogHeader>
                    </div>

                    <DialogPrimitive.Close
                      onClick={closePreview}
                      className="absolute right-5 top-5 p-3 hover:bg-secondary rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <X className="h-6 w-6" aria-hidden="true" />
                      <span className="sr-only">Close preview</span>
                    </DialogPrimitive.Close>
                  </motion.div>
                </motion.div>
              </DialogPrimitive.Content>
            </>
          )}
        </DialogPrimitive.Portal>
      </Dialog>

      <Footer />
    </div>
  );
}

export default CardDeck;
