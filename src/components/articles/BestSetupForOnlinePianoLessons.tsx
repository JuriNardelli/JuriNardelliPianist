import { ArticleLayout } from "@/components/ArticleLayout";

export default function BestSetupForOnlinePianoLessons() {
  return (
    <ArticleLayout slug="best-setup-for-online-piano-lessons">
      <p className="lede">
        When I started teaching piano online, I spent weeks testing
        cameras, microphones, angles, and software. I made every
        mistake you can make &mdash; terrible audio, blinding
        backlighting, laggy video that made my playing look like a
        slideshow. After thousands of lessons, I&apos;ve refined the
        setup to something that actually works. Here&apos;s everything
        I&apos;ve learned.
      </p>

      <h2>
        The camera: angle matters more than resolution
      </h2>

      <p>
        Your teacher needs to see your hands clearly. That&apos;s the
        non-negotiable. A side angle showing both hands and the full
        keyboard from roughly a 45-degree overhead perspective is
        ideal. Most students make the mistake of pointing a laptop
        camera at their face &mdash; useful for conversation, useless
        for teaching piano.
      </p>

      <p>
        You don&apos;t need an expensive camera. A phone on a flexible
        gooseneck mount works brilliantly. Clip it to the music desk
        or a shelf above the piano and angle it down toward the keys.
        If you use a webcam, get one with a wide-angle lens so the
        full keyboard is visible without being ten feet away.
      </p>

      <p>
        Two cameras are even better if your software supports it
        &mdash; one on your hands, one on your face. But if you can
        only have one, choose the hands every time.
      </p>

      <h2>
        Audio: the single biggest upgrade you can make
      </h2>

      <p>
        A laptop microphone will make your piano sound like it&apos;s
        being played inside a tin can. This is the area where a small
        investment makes the biggest difference. An external USB
        microphone placed about two feet from the piano, roughly at
        hammer height, transforms the audio quality.
      </p>

      <p>
        Condenser microphones capture the dynamics and tone of the
        piano far better than built-in mics. You don&apos;t need a
        studio-grade setup &mdash; a decent USB condenser in the 50 to
        100 dollar range is more than enough for lessons. Place it
        slightly above the open lid of an upright or near the strings
        of a grand.
      </p>

      <p>
        Critical: turn off all noise suppression and audio processing
        in your video call software. Zoom, Skype, and others have
        built-in noise cancellation designed for speech. It
        aggressively filters out piano sound, especially quiet
        passages and sustain pedal resonance. In Zoom, go to Settings,
        then Audio, and select &ldquo;Original Sound&rdquo; &mdash;
        this preserves the full range of your piano&apos;s voice.
      </p>

      <h2>
        Lighting: avoid the silhouette
      </h2>

      <p>
        If there&apos;s a window behind you, your teacher sees a dark
        shadow playing a vaguely visible keyboard. Face the window
        instead, or close the blinds and use a desk lamp. The light
        should illuminate your hands and the keys, not your face.
      </p>

      <p>
        A simple LED desk lamp angled toward the keyboard solves
        most lighting problems. Warm white light is easier on the
        eyes than cool white. Avoid overhead fluorescent lights that
        create harsh shadows across the keys.
      </p>

      <h2>
        Internet connection: wired beats wireless
      </h2>

      <p>
        Video calls are only as good as your connection. WiFi is
        convenient but introduces latency spikes and occasional
        dropouts that make real-time musical communication difficult.
        If your piano is near your router, use an ethernet cable. If
        it&apos;s not, a powerline adapter can route ethernet through
        your home&apos;s electrical wiring.
      </p>

      <p>
        You need at least 10 Mbps upload speed for decent quality
        video. Most home connections have this, but check during your
        typical lesson time &mdash; if your family is streaming video
        simultaneously, your bandwidth drops. Close other
        applications, especially anything that uploads or downloads in
        the background.
      </p>

      <h2>
        Software settings that make a difference
      </h2>

      <p>
        Zoom is the most widely used platform for online lessons, and
        with the right settings it works very well. Beyond enabling
        Original Sound, set your audio to &ldquo;High Fidelity Music
        Mode&rdquo; if available. Disable &ldquo;Automatically adjust
        microphone volume&rdquo; &mdash; this prevents the software
        from boosting volume during quiet passages and creating
        distortion during loud ones.
      </p>

      <p>
        For video, enable HD if your connection supports it. Turn off
        virtual backgrounds &mdash; they consume processing power and
        can create visual artifacts around your hands. A clean, simple
        background is better than a virtual beach.
      </p>

      <h2>
        Piano placement and room acoustics
      </h2>

      <p>
        The room itself affects what your teacher hears. Hard surfaces
        create echo and harshness. A carpeted room with some soft
        furnishings naturally absorbs excess reverb. You don&apos;t
        need acoustic treatment &mdash; a bookshelf, curtains, and a
        rug do most of the work.
      </p>

      <p>
        Position the piano so you can place the camera and microphone
        without them being in your way. Leave enough space to sit
        comfortably and move your arms freely. If you use a digital
        piano, you can also connect it directly to your computer via
        USB or audio interface for pristine sound quality &mdash;
        though this requires a bit more technical setup.
      </p>

      <h2>
        The budget setup vs. the ideal setup
      </h2>

      <p>
        Budget (under 50 dollars): Your phone as a second camera on a
        gooseneck mount, earbuds with a built-in microphone (better
        than laptop mic), and a desk lamp for lighting. This is enough
        to get started and learn effectively.
      </p>

      <p>
        Ideal (100 to 200 dollars): A USB condenser microphone on a
        small stand, an external webcam with wide angle or your phone
        on a mount, good lighting, and a wired internet connection.
        This setup delivers audio and video quality that approaches
        what I use for my own teaching.
      </p>

      <p>
        Don&apos;t let gear anxiety stop you from starting. I&apos;ve
        given excellent lessons to students using nothing but an iPad
        propped on a stack of books. The technology enables the
        teaching &mdash; it doesn&apos;t replace it. Start with what
        you have and upgrade as you go.
      </p>
    </ArticleLayout>
  );
}
