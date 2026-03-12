"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Skill } from "@/types/portfolio";

interface SkillsSectionProps {
  skills: Skill[];
}

const categoryIcons: Record<string, string> = {
  Frontend: "🎨",
  Backend: "⚙️",
  DevOps: "🔧",
  Tools: "🛠️",
  Design: "✨",
};

export function SkillsSection({ skills }: SkillsSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  // Group skills by category
  const categories = [...new Set(skills.map((s) => s.category))];

  return (
    <section
      id="skills"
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
            Keahlian <span className="text-primary">& Teknologi</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Teknologi dan tools yang saya kuasai untuk membangun solusi digital berkualitas
          </p>
        </motion.div>

        {/* Tabs for skill categories */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Tabs defaultValue={categories[0]} className="w-full">
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent h-auto p-0">
              {categories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground px-6 py-2 rounded-full border"
                >
                  <span className="mr-2">{categoryIcons[category] || "💻"}</span>
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>

            {categories.map((category) => (
              <TabsContent key={category} value={category} className="mt-0">
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {skills
                    .filter((s) => s.category === category)
                    .map((skill, index) => (
                      <SkillCard key={skill.id} skill={skill} index={index} isInView={isInView} />
                    ))}
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </motion.div>

        {/* All skills badges */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-lg font-semibold mb-4">Semua Teknologi</h3>
          <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.03 }}
                whileHover={{ scale: 1.1 }}
              >
                <Badge
                  variant="outline"
                  className="px-4 py-2 cursor-default hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
                >
                  {skill.name}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

interface SkillCardProps {
  skill: Skill;
  index: number;
  isInView: boolean;
}

function SkillCard({ skill, index, isInView }: SkillCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <Card className="h-full backdrop-blur-sm bg-card/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
        <CardHeader className="pb-2">
          <CardTitle className="text-base flex items-center justify-between">
            <span>{skill.name}</span>
            <span className="text-sm text-muted-foreground font-normal">
              {skill.level}%
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : {}}
            transition={{ duration: 0.8, delay: index * 0.1 + 0.3 }}
          >
            <Progress value={skill.level} className="h-2" />
          </motion.div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
            <span>Beginner</span>
            <span>Expert</span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
