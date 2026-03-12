"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Experience } from "@/types/portfolio";

interface ExperienceSectionProps {
  experiences: Experience[];
}

export function ExperienceSection({ experiences }: ExperienceSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="py-20 md:py-32 relative overflow-hidden bg-muted/30"
      ref={ref}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Pengalaman <span className="text-primary">Kerja</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Perjalanan karir profesional saya di berbagai perusahaan
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <ExperienceItem
              key={exp.id}
              experience={exp}
              index={index}
              isInView={isInView}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ExperienceItemProps {
  experience: Experience;
  index: number;
  isInView: boolean;
  isLeft: boolean;
}

function ExperienceItem({ experience, index, isInView, isLeft }: ExperienceItemProps) {
  const formatDate = (dateStr: string) => {
    const [year, month] = dateStr.split("-");
    const months = [
      "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
      "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
    ];
    return `${months[parseInt(month) - 1] || ""} ${year}`;
  };

  return (
    <motion.div
      className={`relative flex flex-col md:flex-row items-start mb-8 md:mb-12 ${
        isLeft ? "md:flex-row-reverse" : ""
      }`}
      initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.2 }}
    >
      {/* Timeline dot */}
      <motion.div
        className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 rounded-full bg-primary border-4 border-background shadow-lg z-10"
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: index * 0.2 + 0.3 }}
      />

      {/* Content card */}
      <div className={`ml-8 md:ml-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"}`}>
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="backdrop-blur-sm bg-card/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
            <CardHeader>
              <div className="flex items-start justify-between flex-wrap gap-2">
                <div>
                  <CardTitle className="text-xl">{experience.position}</CardTitle>
                  <div className="flex items-center gap-2 mt-1 text-primary font-medium">
                    <Briefcase className="h-4 w-4" />
                    {experience.company}
                  </div>
                </div>
                {!experience.endDate && (
                  <Badge variant="default" className="bg-green-600 hover:bg-green-700">
                    Current
                  </Badge>
                )}
              </div>
            </CardHeader>
            <CardContent>
              {/* Meta info */}
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(experience.startDate)} - {experience.endDate ? formatDate(experience.endDate) : "Sekarang"}
                </div>
                {experience.location && (
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {experience.location}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-muted-foreground mb-4">{experience.description}</p>

              {/* Achievements */}
              {experience.achievements && experience.achievements.length > 0 && (
                <div>
                  <h4 className="font-semibold mb-2 text-sm">Pencapaian:</h4>
                  <ul className="space-y-2">
                    {experience.achievements.map((achievement, idx) => (
                      <motion.li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                        initial={{ opacity: 0, x: -10 }}
                        animate={isInView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.3, delay: index * 0.2 + idx * 0.1 + 0.4 }}
                      >
                        <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                        {achievement}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
