import { Hero } from "./components/Hero";
import { TimelineSection } from "./components/TimelineSection";
import { SDGBadge } from "./components/SDGBadge";
import { WildlifeGuessGame } from "./components/WildlifeGuessGame";
import { AnimatedCounter } from "./components/AnimatedCounter";
import { BeforeAfterSlider } from "./components/BeforeAfterSlider";
import { DataMorphChart } from "./components/DataMorphChart";
import { ScrollProgress } from "./components/ScrollProgress";
import { InteractiveStatCard } from "./components/InteractiveStatCard";
import { TransitionDivider } from "./components/TransitionDivider";
import { IntroGame } from "./components/IntroGame";
import { WildlifeCrossingDesignGame } from "./components/WildlifeCrossingDesignGame";
import { useState } from "react";
import {
  Trees,
  Building2,
  Users,
  Scale,
  TrendingUp,
  Shield,
  AlertTriangle,
  Target,
  MapPin,
  Activity,
} from "lucide-react";
import { Badge } from "./components/ui/badge";
import solutionImage from "figma:asset/df901932174a7adbfc05d46230b90ee26db26285.png";
import reindeerImage from "figma:asset/e95d89c3db262838451a69eda770e962950d969c.png";
import koreanDeerImage from "figma:asset/5812a073579f05176fd75d7a83a78266ab7cb96c.png";
import fragmentedHabitatImage from "figma:asset/0acd142d100778083ca9662e971520f7b838f631.png";
import wildlifeCrossingImage from "figma:asset/5516c54adc9f441069d18e644b7c48b2cf83edd0.png";

export default function App() {
  const scrollMilestones = [
    { label: "Understanding the Challenge", position: 5 },
    { label: "Exploring Solutions", position: 20 },
    { label: "Case Studies: Korea & Sweden", position: 40 },
    { label: "Critical Issues", position: 60 },
    { label: "Sustainable Development Goals", position: 75 },
    { label: "Building a Better Future", position: 90 },
  ];

  return (
    <div className="bg-white">
      <ScrollProgress milestones={scrollMilestones} />
      
      {/* Intro Game - First Interactive Section */}
      <IntroGame />
      
      <Hero />

      {/* The Challenge */}
      <TimelineSection imageUrl="https://images.unsplash.com/photo-1729250830876-ef3d3e32cd0d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZWVyJTIwZm9yZXN0JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzYyMTk3MzIyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral">
        <div className="space-y-4">
          <Badge className="bg-red-100 text-red-700">
            The Challenge
          </Badge>
          <h2>Habitat Fragmentation</h2>
          <p className="text-gray-600">
            In modern society, infrastructure development has
            greatly contributed to improving the quality of
            human life. However, it has also caused severe
            destruction to natural ecosystems. In particular,
            transportation infrastructure such as roads and
            railways blocks the movement of wildlife, leading to
            habitat fragmentation and isolated populations. This
            has resulted in a rapid decline in biodiversity.
            {/* Road infrastructure creates barriers that fragment wildlife habitats, leading to
            isolated populations, reduced genetic diversity, and increased wildlife-vehicle
            collisions. Every year, millions of animals are killed on roads worldwide, threatening
            biodiversity and ecosystem health. */}
          </p>
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-500">
                Annual wildlife-vehicle collisions
              </p>
              <p className="text-red-600">Millions globally</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-gray-500">Impact</p>
              <p className="text-red-600">Biodiversity loss</p>
            </div>
          </div>
        </div>
      </TimelineSection>

      {/* Transition with animated divider */}
      <TransitionDivider variant="wave" color="#10b981" height={80} />

      {/* Impact Statistics - Interactive Cards */}
      <div className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2>The Impact in Numbers</h2>
            <p className="text-gray-600 mt-2">Real-world consequences of habitat fragmentation</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            <InteractiveStatCard
              icon={<AlertTriangle className="w-6 h-6" />}
              title="Wildlife Collisions"
              value={<AnimatedCounter value={1000000} suffix="+" duration={2.5} />}
              description="Annual wildlife deaths on roads globally"
              expandedContent="Road mortality affects millions of animals worldwide, with large mammals, amphibians, and reptiles being particularly vulnerable. This represents both a biodiversity crisis and a significant economic cost."
              color="red"
            />
            <InteractiveStatCard
              icon={<Target className="w-6 h-6" />}
              title="Habitat Loss"
              value={<AnimatedCounter value={75} suffix="%" duration={2} />}
              description="Of Earth's land modified by humans"
              expandedContent="Infrastructure development fragments natural habitats, isolating wildlife populations and reducing genetic diversity, which threatens long-term species survival."
              color="orange"
            />
            <InteractiveStatCard
              icon={<Activity className="w-6 h-6" />}
              title="Species at Risk"
              value={<AnimatedCounter value={28000} suffix="+" duration={2.5} />}
              description="Threatened species worldwide (IUCN)"
              expandedContent="Habitat fragmentation is a leading cause of biodiversity decline, affecting migration patterns, breeding success, and ecosystem health."
              color="purple"
            />
          </div>
        </div>
      </div>

      {/* Transition divider */}
      <TransitionDivider variant="dots" color="#10b981" />

      {/* Interactive Guessing Game - Test Your Knowledge */}
      <div className="bg-white py-20 px-6">
        <div className="mb-12">
          <WildlifeGuessGame />
        </div>
      </div>
      
      {/* The Solution */}
      <TimelineSection imageUrl={solutionImage} reverse>
        <div className="space-y-4">
          <Badge className="bg-emerald-100 text-emerald-700">
            The Solution
          </Badge>
          <h2>Wildlife Crossings</h2>
          <p className="text-gray-600">
            A novel solution has been praised as the answer to
            this problem, namely the wildlife crossing. Wildlife
            crossings are designated and designed structures
            that incorporate soil and other ecological features
            typical to that area, designed so that the animals
            are able to cross safely, often perpendicular to
            that human structure.
            {/* Wildlife overpasses, also known as fauna passages or eco-bridges, are structures that
            allow animals to safely cross human-made barriers. These green bridges reconnect
            fragmented habitats, enabling wildlife to move freely between feeding grounds, breeding
            areas, and seasonal habitats. */}
          </p>
          <ul className="space-y-2 text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">✓</span>
              <span>
                Reduce wildlife-vehicle collisions
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">✓</span>
              <span>Restore ecological connectivity</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-600 mt-1">✓</span>
              <span>
                Support genetic diversity and healthy
                populations
              </span>
            </li>
          </ul>
        </div>
      </TimelineSection>

      {/* INTRO */}
      <TimelineSection
        imageUrl="https://images.unsplash.com/photo-1577328284865-56f2943d785d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxrb3JlYW4lMjBmb3Jlc3QlMjBtb3VudGFpbnMlMjBkZWVyfGVufDF8fHx8MTc2Mjk2OTcwNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        reverse
      >
        <div className="space-y-4">
          {/* <Badge className="bg-blue-100 text-blue-700">
            Case Study: South Korea
          </Badge> */}
          <h2>Wildlife crossings, however, are not a silver bullet</h2>
          <p className="text-gray-600">
            They are mismanaged by government agencies, and they are encumbered by 
            fundamental flaws in the actual ecological and material design of these 
            wildlife ways. Taking a robust view of this problem, this essay suggests 
            that we must go beyond increasing the number of crossings and instead focus 
            on ecological design tailored to target species, strengthen maintenance and 
            monitoring systems, control human access, and clearly define legal and 
            administrative responsibilities.
            {/* South Korea's mountainous terrain is home to diverse
            wildlife including the Korean water deer, roe deer,
            Asian black bear, and the endangered Korean goral.
            With rapid infrastructure development, the country
            has integrated wildlife passages into its highway
            system to maintain ecological connectivity. */}
          </p>
          {/* <div className="bg-blue-50 p-6 rounded-xl mt-4">
            <h4 className="mb-3">Key Achievements</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span>
                <span>
                  <strong>38 wildlife passages</strong>{" "}
                  installed across major highways
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span>
                <span>
                  Focus on{" "}
                  <strong>mountainous corridors</strong>{" "}
                  connecting Baekdudaegan mountain range
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span>
                <span>
                  Camera trap monitoring shows{" "}
                  <strong>regular usage</strong> by target
                  species
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-1">→</span>
                <span>
                  Integration with{" "}
                  <strong>
                    national biodiversity strategy
                  </strong>
                </span>
              </li>
            </ul>
          </div> */}
        </div>
      </TimelineSection>

      {/* Before/After Visual Comparison */}
      <div className="bg-gradient-to-b from-white to-emerald-50 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-emerald-100 text-emerald-700">
              Visual Impact
            </Badge>
            <h2>The Transformation</h2>
            <p className="text-gray-600 mt-2">
              See the difference wildlife crossings make - drag the slider to compare
            </p>
          </div>
          <BeforeAfterSlider
            beforeImage={fragmentedHabitatImage}
            afterImage={wildlifeCrossingImage}
            beforeLabel="Fragmented Habitat"
            afterLabel="Wildlife Crossing"
          />
        </div>
      </div>

      {/* Transition divider */}
      <TransitionDivider variant="curve" color="#10b981" height={100} />

      {/* MAIN */}
      <TimelineSection imageUrl="https://images.unsplash.com/photo-1710959473200-e8556afca4c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzd2VkZW4lMjBmb3Jlc3QlMjB3aWxkbGlmZSUyMG1vb3NlfGVufDF8fHx8MTc2Mjk2OTcwN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral">
        <div className="space-y-4">
          {/* <Badge className="bg-emerald-100 text-emerald-700">
            Case Study: Sweden
          </Badge> */}
          <h2>The principal object of the wildlife crossing...</h2>
          <p className="text-gray-600">
             is to reconnect habitats fragmented by artificial structures 
            like roads, making it conducive for the ecosystem to gradually fill in what had been lost to the roadway. 
            Most often containing some mixture of wood, rock, soil, mud, and grass, 
            they most often manifest in overpasses and underpasses. 
            
            The Swedish Transportation Administration observes that these structures reduce wildlife-vehicle collisions 
            by up to 90%, and it even goes further to say that genetic diversity and ecosystem resilience is on 
            the whole better than it was before these were introduced. They are generally divided into overpasses and underpasses,
            and are constructed using natural materials to encourage actual use by animals. These crossings have been proven to 
            contribute positively to maintaining genetic diversity between populations and enhancing ecosystem resilience. 
            Although the legal obligations are not so firmly defined, the Swedish Transport Administration works in tandem 
            with a research organization, TREIKOL, in order to generate data through a standardized monitoring system that 
            records data based on thermal imaging, radar systems, and cameras. 
            
            Likewise, South Korea legally mandates the installation of wildlife crossings under the Natural Environment Conservation Act, 
            and as of 2025, a total of 616 crossings have been installed.

            {/* Sweden has been at the forefront of wildlife passage
            design in Europe, with extensive networks of
            overpasses and underpasses primarily designed for
            moose, reindeer, and lynx. The country's approach
            emphasizes long-term monitoring and adaptive
            management. */}
          </p>
          {/* <div className="bg-emerald-50 p-6 rounded-xl mt-4">
            <h4 className="mb-3">Swedish Success Model</h4>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">→</span>
                <span>
                  <strong>Over 1,000 wildlife passages</strong>{" "}
                  including bridges and tunnels
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">→</span>
                <span>
                  Significant reduction in{" "}
                  <strong>moose-vehicle collisions</strong>{" "}
                  (estimated 5,000+ per year prevented)
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">→</span>
                <span>
                  <strong>EU-funded research</strong> on
                  effectiveness and best practices
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-600 mt-1">→</span>
                <span>
                  Integration with <strong>Trafikverket</strong>{" "}
                  (Swedish Transport Administration) planning
                </span>
              </li>
            </ul>
          </div> */}
        </div>
      </TimelineSection>

      {/* Comparative Data Visualization - Korea vs Sweden */}
      <div className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-blue-100 text-blue-700">
              Data Comparison
            </Badge>
            <h2>Korea vs Sweden: A Comparative Analysis</h2>
            <p className="text-gray-600 mt-2">
              Different approaches to wildlife crossing implementation
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <DataMorphChart
              title="Wildlife Crossings by Type"
              subtitle="South Korea (2023)"
              data={[
                { name: 'Overpasses', value: 365, color: '#10b981' },
                { name: 'Underpasses', value: 199, color: '#3b82f6' },
              ]}
              height={280}
            />
            <DataMorphChart
              title="Collision Reduction Impact"
              subtitle="Effectiveness Comparison"
              data={[
                { name: 'Sweden', value: 90, color: '#059669' },
                { name: 'Global Avg', value: 70, color: '#f59e0b' },
                { name: 'Korea', value: 65, color: '#3b82f6' },
              ]}
              height={280}
            />
          </div>

          {/* Key Insights */}
          <div className="grid md:grid-cols-3 gap-6">
            <InteractiveStatCard
              icon={<MapPin className="w-6 h-6" />}
              title="South Korea"
              value={<AnimatedCounter value={616} duration={2} />}
              description="Total wildlife crossings (2025)"
              expandedContent="South Korea has implemented a comprehensive network with legal mandates under the Natural Environment Conservation Act, focusing on mountainous terrain connectivity."
              color="blue"
            />
            <InteractiveStatCard
              icon={<MapPin className="w-6 h-6" />}
              title="Sweden"
              value={<AnimatedCounter value={1000} suffix="+" duration={2.5} />}
              description="Wildlife passages nationwide"
              expandedContent="Sweden leads Europe in wildlife infrastructure with extensive monitoring through TREIKOL research and the Swedish Transport Administration partnership."
              color="emerald"
            />
            <InteractiveStatCard
              icon={<TrendingUp className="w-6 h-6" />}
              title="Effectiveness"
              value="Up to 90%"
              description="Collision reduction (Sweden)"
              expandedContent="Swedish data shows the highest effectiveness globally, attributed to species-specific design, regular monitoring, and adaptive management practices."
              color="purple"
            />
          </div>
        </div>
      </div>

      {/* Transition divider */}
      <TransitionDivider variant="diagonal" color="#ef4444" height={100} />

      {/* PROBLEM */}
      <div className="bg-gradient-to-b from-slate-50 to-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-red-100 text-red-700">
              Critical Issues
            </Badge>
            <h2>Main Issues with Wildlife Crossings</h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Despite these achievements, many wildlife crossings still fail to function effectively due to several 
              structural and administrative shortcomings.
            </p>
          </div>

          {/* Interactive Design Game */}
          <WildlifeCrossingDesignGame />

          {/* Issue 1 & 2: Design and Management */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Design Issues */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-700 font-bold">1</span>
                </div>
                <h3 className="text-xl">Design & Structure Problems</h3>
              </div>
              <p className="text-gray-600 mb-4">
                Some crossings are built with uniform designs that do not consider the ecological characteristics 
                of target species, making them difficult or unusable for certain animals.
              </p>
              <ul className="space-y-2 text-gray-600 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">×</span>
                  <span>Steep gradients hinder wildlife access</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">×</span>
                  <span>Insufficient width or height for target species</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">×</span>
                  <span>One-size-fits-all approach ignores ecological needs</span>
                </li>
              </ul>
            </div>

            {/* Management Issues */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-700 font-bold">2</span>
                </div>
                <h3 className="text-xl">Poor Management & Maintenance</h3>
              </div>
              <p className="text-gray-600 mb-4">
                After installation, many crossings lack regular monitoring and maintenance, leading to deteriorating 
                conditions that compromise their effectiveness.
              </p>
              <ul className="space-y-2 text-gray-600 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">×</span>
                  <span>Dead or unmanaged vegetation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">×</span>
                  <span>Damaged guide fences allowing road access</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-600 mt-1">×</span>
                  <span>Increased risk of wildlife-vehicle collisions</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Wildlife Images Section */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={reindeerImage} alt="Reindeer in Sweden" className="w-full h-[350px] object-cover scale-110" />
              <div className="bg-white p-4">
                <p className="text-gray-700 text-center">
                  <strong>Swedish Reindeer</strong> - One of the primary species benefiting from wildlife crossings
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img src={koreanDeerImage} alt="Korean deer" className="w-full h-[350px] object-cover" />
              <div className="bg-white p-4">
                <p className="text-gray-700 text-center">
                  <strong>Korean Water Deer</strong> - Target species for South Korean wildlife passages
                </p>
              </div>
            </div>
          </div>

          {/* Issues 3, 4, 5 */}
          <div className="space-y-6">
            {/* Issue 3 */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-700 font-bold">3</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-3">Inappropriate Human Use</h3>
                  <p className="text-gray-600 mb-3">
                    Some crossings are repurposed as walking trails or exercise spaces, and even fitness equipment 
                    has been installed in certain areas. This deters wildlife from using the structures and undermines 
                    their ecological purpose.
                  </p>
                  <div className="bg-red-50 p-4 rounded-lg">
                    <p className="text-red-900">
                      <strong>Impact:</strong> Human presence and activity make wildlife avoid the crossings entirely, 
                      defeating their purpose and forcing animals back onto dangerous roads.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Issue 4 */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-700 font-bold">4</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-3">Fragmented Management Responsibility</h3>
                  <p className="text-gray-600 mb-3">
                    The division of management responsibility among multiple authorities poses significant challenges. 
                    The Ministry of Land, Infrastructure and Transport, the Ministry of Environment, the Korea Expressway 
                    Corporation, and local governments all manage wildlife crossings independently.
                  </p>
                  <div className="bg-amber-50 p-4 rounded-lg">
                    <p className="text-amber-900">
                      <strong>Challenge:</strong> This fragmented approach makes it difficult to implement a standardized 
                      and consistent maintenance system across all wildlife crossings.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Issue 5 */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <div className="flex items-start gap-3 mb-4">
                <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-red-700 font-bold">5</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xl mb-3">Vegetation & Installation Issues</h3>
                  <p className="text-gray-600 mb-3">
                    Some crossings are planted with non-native species or are installed too sparsely to serve as 
                    effective habitat corridors, making them inadequate for their intended purpose.
                  </p>
                  <ul className="space-y-2 text-gray-600 ml-4">
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">×</span>
                      <span>Non-native plant species don't attract local wildlife</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">×</span>
                      <span>Sparse installation fails to create continuous corridors</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-600 mt-1">×</span>
                      <span>Lack of ecological authenticity reduces functionality</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SDG Section */}
      <div className="bg-gradient-to-b from-emerald-50 to-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">
              United Nations SDGs
            </Badge>
            <h2>Contributing to Global Sustainability Goals</h2>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4">
              Wildlife overpasses directly support three
              critical Sustainable Development Goals
            </p>
          </div>

          <div className="space-y-12">
            {/* SDG 15 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-start gap-6">
                <Trees
                  className="text-emerald-600 flex-shrink-0"
                  size={48}
                />
                <div className="flex-1">
                  <SDGBadge
                    number={15}
                    title="Life on Land"
                    color="#56C02B"
                  />
                  <h3 className="mt-4 mb-3">
                    Protect, Restore and Promote Sustainable Use
                    of Terrestrial Ecosystems
                  </h3>
                  <p className="text-gray-600">
                    Wildlife overpasses directly combat habitat
                    loss and fragmentation, key threats to
                    terrestrial biodiversity. By reconnecting
                    ecosystems, they support target 15.5 (reduce
                    degradation of natural habitats) and 15.9
                    (integrate ecosystem values into planning).
                  </p>
                </div>
              </div>
            </div>

            {/* SDG 9 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-start gap-6">
                <Building2
                  className="text-blue-600 flex-shrink-0"
                  size={48}
                />
                <div className="flex-1">
                  <SDGBadge
                    number={9}
                    title="Industry, Innovation and Infrastructure"
                    color="#FD6925"
                    delay={0.1}
                  />
                  <h3 className="mt-4 mb-3">
                    Build Resilient Infrastructure
                  </h3>
                  <p className="text-gray-600">
                    Integrating wildlife passages into
                    transportation infrastructure demonstrates
                    sustainable and resilient design. These
                    innovations align with target 9.1 (develop
                    quality, reliable, sustainable and resilient
                    infrastructure) and 9.4 (upgrade
                    infrastructure for sustainability).
                  </p>
                </div>
              </div>
            </div>

            {/* SDG 11 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg">
              <div className="flex items-start gap-6">
                <Users
                  className="text-orange-600 flex-shrink-0"
                  size={48}
                />
                <div className="flex-1">
                  <SDGBadge
                    number={11}
                    title="Sustainable Cities and Communities"
                    color="#FD9D24"
                    delay={0.2}
                  />
                  <h3 className="mt-4 mb-3">
                    Make Cities Inclusive, Safe, Resilient and
                    Sustainable
                  </h3>
                  <p className="text-gray-600">
                    Wildlife overpasses contribute to
                    sustainable urban planning by reducing
                    environmental impact and creating safer
                    roads. They support target 11.4 (protect
                    natural heritage) and 11.6 (reduce
                    environmental impact of cities).
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONCLUSION */}
      <TimelineSection
        imageUrl="https://images.unsplash.com/photo-1578913020856-1c5ded2ce3e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGluZnJhc3RydWN0dXJlfGVufDF8fHx8MTc2MjIwNzgwM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        reverse
      >
        <div className="space-y-4">
          {/* <Badge className="bg-purple-100 text-purple-700">
            Legal & Administrative Framework
          </Badge> */}
          <h2>Building the Foundation for Success</h2>
          <p className="text-gray-600">
            Wildlife crossings are not merely auxiliary structures attached to roads—they are strategic assets that 
            simultaneously promote biodiversity conservation and sustainable infrastructure development. 
            However, the current system still has much room for improvement in terms of installation volume, design diversity, 
            and management. To enhance their practical effectiveness, we must go beyond increasing the number of crossings and 
            instead focus on ecological design tailored to target species, strengthen maintenance and monitoring systems, 
            control human access, and clearly define legal and administrative responsibilities. Only through such a systematic approach 
            can we truly achieve harmony between infrastructure and the natural environment, paving the way for sustainable development.
          </p>
          {/* <div className="grid gap-4 pt-4">
            <div className="flex gap-3 p-4 bg-white rounded-lg border border-gray-200">
              <Scale
                className="text-purple-600 flex-shrink-0"
                size={24}
              />
              <div>
                <p className="text-gray-900 mb-1">
                  Legal Requirements
                </p>
                <p className="text-gray-600">
                  Mandatory environmental impact assessments and
                  wildlife corridor protection
                </p>
              </div>
            </div>
            <div className="flex gap-3 p-4 bg-white rounded-lg border border-gray-200">
              <Shield
                className="text-purple-600 flex-shrink-0"
                size={24}
              />
              <div>
                <p className="text-gray-900 mb-1">
                  Standards & Guidelines
                </p>
                <p className="text-gray-600">
                  Technical specifications for design,
                  construction, and monitoring
                </p>
              </div>
            </div>
            <div className="flex gap-3 p-4 bg-white rounded-lg border border-gray-200">
              <TrendingUp
                className="text-purple-600 flex-shrink-0"
                size={24}
              />
              <div>
                <p className="text-gray-900 mb-1">
                  Long-term Monitoring
                </p>
                <p className="text-gray-600">
                  Regular assessment of effectiveness and
                  adaptive management
                </p>
              </div>
            </div>
          </div> */}
        </div>
      </TimelineSection>

      {/* Sweco Report & Business Benefits */}
      {/* <TimelineSection imageUrl="https://images.unsplash.com/photo-1524247108137-732e0f642303?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc2MjI2MzY3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral">
        <div className="space-y-4">
          <Badge className="bg-amber-100 text-amber-700">
            Business Case
          </Badge>
          <h2>Future-Proofing Through Biodiversity</h2>
          <p className="text-gray-600">
            According to the Sweco report from 2025,
            biodiversity plays a crucial role in future-proofing
            companies. Investing in wildlife infrastructure is
            not just environmental stewardship—it's strategic
            business planning.
          </p>
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-xl mt-6">
            <p className="text-gray-900 mb-4">
              <strong>Key Business Benefits:</strong>
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>
                  <strong>Risk Mitigation:</strong> Reduced
                  legal and reputational risks from
                  environmental damage
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>
                  <strong>Regulatory Compliance:</strong>{" "}
                  Proactive alignment with evolving biodiversity
                  regulations
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>
                  <strong>Market Advantage:</strong> Enhanced
                  brand value and stakeholder trust
                </span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-600 mt-1">•</span>
                <span>
                  <strong>Cost Savings:</strong> Fewer
                  accidents, reduced insurance costs, and
                  long-term operational efficiency
                </span>
              </li>
            </ul>
          </div>
        </div>
      </TimelineSection> */}

      {/* Ending */}
      <div className="bg-gradient-to-b from-emerald-900 to-emerald-950 text-white py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-white mb-6">
            A Win-Win for Nature and Business
          </h2>
          <p className="text-emerald-100 text-xl mb-8">
            By establishing comprehensive legal and
            administrative frameworks for wildlife overpasses,
            we create a pathway to achieve multiple SDG goals
            while delivering tangible business value. The
            investment in biodiversity infrastructure today
            safeguards both ecosystems and economic prosperity
            for tomorrow.
          </p>
          <div className="flex flex-wrap gap-4 justify-center pt-8">
            <div className="px-6 py-3 bg-emerald-700 rounded-lg">
              <p className="text-emerald-200">
                Protected Habitats
              </p>
              <p className="text-white">
                Ecological Connectivity
              </p>
            </div>
            <div className="px-6 py-3 bg-emerald-700 rounded-lg">
              <p className="text-emerald-200">Safer Roads</p>
              <p className="text-white">Reduced Collisions</p>
            </div>
            <div className="px-6 py-3 bg-emerald-700 rounded-lg">
              <p className="text-emerald-200">
                Sustainable Development
              </p>
              <p className="text-white">
                Future-Proof Business
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}