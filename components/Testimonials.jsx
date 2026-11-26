'use client';

import { useState, useEffect } from 'react';
import styles from './Testimonials.module.css';

const TESTIMONIALS = [
  { text: "Tom Zarcone has supported the BRHS Football program for several seasons. He's consistently provided excellent quality and consistent results. He's been a big part of our football community for the last few years.", name: 'Evan Fromberg, Director of Operations — BRHS Football' },
  { text: "I absolutely love the photos that Tom was able to capture! From the action on the field to the little moments on the sidelines. Thank you for giving our families memories we'll get to keep long after the season ends. Highly recommend!", name: 'Kristy C., BRHS Football Parent' },
  { text: "We had a really great experience working with Tom for our fall family photoshoot. He was really helpful in selecting a good location for us that would also work well for our toddler and dog, and would capture the fall foliage in its prime. He knew the park that he chose very well too, which made it so much easier given that we were dealing with a short attention span with our toddler. … He captured some really adorable and special moments of my son, and overall just great photos of my family. I will definitely be using Tom again for any professional photo needs I have for my family.", name: 'Alyssa T., Family Portrait Client' },
  { text: "Zarcone Photography is truly the best! Tom has an incredible passion for what he does, and it comes through in every single shot he captures. Some of my absolute favorite pictures of my daughter are the wrestling match photos he took. If you need someone who genuinely cares about their craft and delivers unforgettable images, Zarcone Photography is your guy!", name: 'Katie Kelly' },
  { text: "Tom at Zarcone Photography is simply outstanding! His talent, creativity, and professionalism are second to none. The quality of his photography and graphic design work has taken BRHS Wrestling's social media presence to another level — every photo captures the intensity and emotion of the sport, and his graphics consistently look sharp, professional, and engaging. Beyond the work itself, Tom is reliable, easy to work with, and genuinely cares about delivering the best results. Whether it's sports, events, portraits, or branding, I can't recommend Zarcone Photography highly enough.", name: 'Kyle Murphy, Head Wrestling Coach — BRHS' },
  { text: "I had the pleasure of using Tom's services many times over the course of 4 years during my son's wrestling career. Tom has a knack for capturing just the right moment in whatever type of lighting, no matter the subject speed, and always getting an excellent shot. Thank you Tom!", name: 'Anthony D., Wrestling Parent' },
  { text: "We had the pleasure of using Zarcone Photography for 2 of our children's sports. He covered an array of action shots from every angle around the field of our daughter catching and hitting with her club team and also her D1 college softball team. He also covered a couple of our son's AAU basketball games. His attention to detail and his action shots capture the feeling of those moments for a lifetime. A true master of his craft!", name: 'Brian M., Sports Parent' },
  { text: "Zarcone Photography absolutely came in clutch as a new business and event partner for our long-standing pet supply business in the area. 10/10!!! Thank you, guys!", name: 'Dustin M., Local Business Owner' },
  { text: "Working with Zarcone Photography has been an outstanding experience for our school community. Tom is the consummate professional — organized, dependable, and committed to representing our students, athletes, and programs in the best possible light. Communication is excellent, deadlines are always met, and every interaction reflects a true partnership. We highly recommend Zarcone Photography to any school or organization looking for a professional photographer who delivers exceptional results.", name: 'Peter Engel' },
  { text: "Tom is extremely professional, dedicated, and passionate about capturing incredible moments. Over the years he has taken countless amazing photos and created banners, posters, and other items for us. Highly recommend his services.", name: 'Phoebe L.' },
  { text: "Zarcone Photography has been such a pleasure to work with and to get to know! Your photos are so beyond expectations. I love that you don't just take pictures, you capture moments. You are also so easy to work with! You made the entire process easy and stress-free. You're totally awesome and we'll see you for our next event.", name: 'Patricia' },
  { text: "Photo shoot was great and the pictures came out amazing!! Will definitely be using Zarcone Photography again. Tom was super helpful with everything from start to finish including some special editing I wanted done.", name: 'Joseph' },
  { text: "I had a session booked for holiday photos and we had our baby with us. Super professional and the photos were phenomenal even though the baby wasn't quite in the mood. They followed up to make sure everything went ok — I can't wait to do more with them!", name: 'Julia' },
  { text: "Tom & Chloe are awesome! They make the experience fun and comfortable, and the photos came out great. We just had our second family photoshoot with them, and we will definitely be using them again.", name: 'Meghann' },
  { text: "Tom and the team at Zarcone Photography are incredible to work with and are top notch professionals. We unfortunately needed to move our outdoor charity event up by 24 hours due to an impending storm, and Tom jumped into action and accommodated the date change. I don't know any other photography group that would be able to pivot so quickly and with a positive outlook.", name: "Andi's Team" },
  { text: "We used Zarcone Photography for capturing a 3 generation family photo and the service, experience and quality were all top notch! Tom & his team are easy to communicate with, very open and efficient! Thank you Tom for creating a timeless memory for my family and me.", name: 'Leon & Theresa' },
  { text: "I seriously can't say enough positive things about our experience having our family photos done with Zarcone Photography!!! I have a seriously stubborn 3 year old that refuses to get his pic taken. Somehow Tom and his assistant got him to take pictures and were BEYOND patient!! The added bonus was the pics came out amazing!!!", name: 'Megan' },
  { text: "Working with Zarcone Photography this season was a great experience. Tom is an excellent sports photographer who captured incredible photos that showcased the energy, emotion, and personality of our athletes. He also went beyond photography by helping create individual graphics, senior posters, postseason group graphics, and photo gifts. Looking forward to working with him again next season!", name: 'Erika' },
  { text: "Tom was an absolute pleasure to work with. He was patient, clear and detailed. My team had a wonderful experience taking photos for their senior night. We had a large group and it was no challenge for him to manage. I highly recommend Tom and his team for any projects that you may have.", name: 'Coach Adam' },
  { text: "Amazing action photography and highlight videos. He's been doing both my son's wrestling seasons for the last 5 years. Highly recommended!", name: 'Gabe P., Wrestling Parent' },
  { text: "Great action photos of the wrestling season!", name: 'Rick' },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setActive(i => (i + 1) % TESTIMONIALS.length);
        setVisible(true);
      }, 400);
    }, 6000);
    return () => clearInterval(t);
  }, []);

  function goTo(i) {
    setVisible(false);
    setTimeout(() => { setActive(i); setVisible(true); }, 400);
  }

  const t = TESTIMONIALS[active];

  return (
    <section className={styles.section}>
      <div className={styles.inner}>
        <p className={`eyebrow ${styles.eyebrow}`}>What Clients Say</p>
        <div className={`${styles.quoteWrap} ${visible ? styles.show : styles.hide}`}>
          <div className={styles.mark}>"</div>
          <blockquote className={styles.quote}>{t.text}</blockquote>
          <cite className={styles.cite}>— {t.name}</cite>
        </div>
        <div className={styles.dots}>
          {TESTIMONIALS.map((_, i) => (
            <button
              key={i}
              className={`${styles.dot} ${i === active ? styles.dotActive : ''}`}
              onClick={() => goTo(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
