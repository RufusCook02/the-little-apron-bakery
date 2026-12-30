// The body of each blog post, keyed by the slug in src/data/blog.js. Rendered
// by src/pages/BlogPost.jsx inside `.la-post-body`, which styles the plain h2,
// h3, p and ul elements here, so the posts carry no inline styles.
//
// The words are Cushla's, from her August 2026 change doc, with typos fixed
// (listed in the PR that added them). Headings run h2 then h3, under the
// page's single h1 (the post title).
//
// JSX, so this file must only ever be imported by components, never by
// src/data/routes.js: scripts/screenshot.mjs imports routes.js under plain
// Node, which can't parse it.

export const POST_BODIES = {
  'meet-our-baker': (
    <>
      <p>
        Hello, I'm Cushla! And if you're new around here, welcome to The Little
        Apron.
      </p>
      <p>
        I've been wanting to share a little more about the story behind this
        brand, because while my "<a href="/our-story">Our Story</a>" page gives
        you a glimpse into my journey, there's so much more to the story.
      </p>
      <p>
        So, grab a cuppa, get comfy, and let me take you back to where it all
        began.
      </p>

      <h2>A little girl with a big love for baking</h2>
      <p>
        My love for baking and decorating started when I was little. Some of my
        earliest memories are of being in the kitchen, baking alongside family,
        wearing my little red apron and dreaming up all the things I could
        create.
      </p>
      <p>
        I was always drawn to being amongst a bit of the chaos in the kitchen
        and lending a hand where I could. And, of course, the decorating side of
        things was just as exciting. I loved the idea that a cake could be more
        than just a sweet treat. You could decorate it with all the lollies and
        colours you choose so it's a statement on the table, as well as
        something tasty.
      </p>
      <p>
        As my love for baking grew, so did my eagerness to learn. Living in a
        small rural town meant baking lessons weren't exactly on our doorstep,
        so we reached out to our community. I was incredibly lucky to learn from
        others who shared that same passion and were willing to pass on their
        knowledge.
      </p>
      <p>
        That's where I really started finding my feet with fondant, cake
        decorating and all the little details that make a cake come together.
      </p>

      <h2>My first little business</h2>
      <p>
        Even before The Little Apron, I had a little business of my own at
        school called Homemade Elegance.
      </p>
      <p>
        Alongside my team, we established a fictional business providing
        healthier alternatives to snack bars for lunch boxes. These were healthy
        baked slices using raw ingredients. We were tasked with creating a
        business plan, formalising the product, undertaking marketing and
        actually selling the product to customers. We attended many markets and
        became quite profitable.
      </p>
      <p>
        This was my very first taste of turning something I loved into something
        I could share with others. Looking back, it makes me smile because, even
        then, I had that little entrepreneurial spirit and a love for creating
        something of my own.
      </p>
      <p>
        I didn't know it at the time, but those little beginnings were laying
        the foundations for what was to come.
      </p>

      <h2>The job that changed everything</h2>
      <p>
        At 15, I landed my first job at The Sugar Shed, a dessert restaurant in
        Pukekohe. I couldn't have asked for a better first job.
      </p>
      <p>
        Working alongside Fiona and the team was such a special experience. I
        learnt so much, not just about baking, but about the art behind it all.
        This was where I really fell in love with buttercream, creating
        beautiful cakes and bringing people's ideas to life.
      </p>
      <p>
        It was one thing to bake at home, but being surrounded by people who
        shared the same passion and getting to learn from them every day while
        being paid was something else entirely.
      </p>
      <p>
        I am lucky enough to still call Fiona my mentor and friend. We have
        continued to share our creations and knowledge with each other. The
        Sugar Shed really helped shape the baker and decorator I am today, and
        I'll always be so grateful for that chapter of my life.
      </p>

      <h2>The little mint green mixer</h2>
      <p>
        Now, if there's one thing that holds a special place in my heart, it's
        my very first stand mixer.
      </p>
      <p>
        At 15, I saved up my first few pay cheques and bought myself a mint
        green stand mixer. I can still remember how special that purchase felt.
        It wasn't just a mixer; it was a little investment in something I
        absolutely loved.
      </p>
      <p>And that mint green machine is still going strong today!</p>
      <p>
        For years, baking was something I did for family and friends. Birthday
        cakes, celebration cakes, cupcakes and anything in between. Every
        creation was another opportunity to practise, learn, experiment and get
        a little better.
      </p>

      <h2>From CushsCreations to something new</h2>
      <p>
        For the last five years, my creations lived under the name
        CushsCreations – something I started from my flat during university.
      </p>
      <p>
        I loved sharing my cakes online, experimenting with different designs
        and bringing people's ideas to life. There is something so rewarding
        about being trusted to create a cake for someone's special occasion.
        Knowing that something you've made will be part of their memories is a
        feeling that never gets old.
      </p>
      <p>But as time went on, I started dreaming about something bigger.</p>
      <p>
        I wanted a space that was more than just cakes. A space where I could
        share my love for baking and decorating, teach others, host workshops,
        and create experiences that bring people together in the kitchen.
      </p>
      <p>And that's where The Little Apron came in.</p>

      <h2>A new chapter, a new apron</h2>
      <p>
        The Little Apron is so much more than a name or a business to me. It's a
        little piece of every chapter that came before it.
      </p>
      <p>
        It's the little girl in the kitchen with Mum. It's Homemade Elegance.
        It's The Sugar Shed, Fiona and all the things I learnt along the way.
        It's that little mint green mixer, years of birthday cakes and the joy
        of creating something with my own two hands.
      </p>
      <p>
        Today, The Little Apron is my little corner of the world where I get to
        create beautiful custom cakes, share the joy of baking through
        workshops, teach little ones and grown-ups alike, and hopefully inspire
        others to find their own love for creating.
      </p>
      <p>And the best part? This is only the beginning.</p>
      <p>
        Thank you for being here, for supporting my little business, and for
        being part of this journey. Whether you've been following along since
        CushsCreations or you've just discovered The Little Apron, I'm so glad
        you're here.
      </p>
      <p>
        Because if there's one thing I've learnt along the way, it's that the
        sweetest memories really are made in the kitchen. Stay tuned, because
        there is plenty more to come.
      </p>
      <p className="la-post-signoff">
        With love,
        <br />
        Cushla
      </p>
    </>
  ),

  'american-vs-swiss-meringue-buttercream': (
    <>
      <p>
        When it comes to choosing the perfect cake, it's not just the cake
        itself that plays a part. It's also the buttercream. Think about the
        fact that the cake is covered in buttercream. There is the filling, the
        crumb coat, the final coat and the final piped details. So, buttercream
        is actually quite important, but what kind would you choose?
      </p>
      <p>
        Two of the most popular options are American buttercream and Swiss
        meringue buttercream. While both are delicious in their own ways, there
        are some key differences that can completely change your cake
        experience.
      </p>
      <p>
        At our cake studio, we love a buttercream that complements the cake
        rather than overpowering it. So, let's explore the difference!
      </p>

      <h2>American Buttercream</h2>
      <p>
        American buttercream is probably the buttercream most people are
        familiar with. It's made by beating butter together with icing sugar, a
        little liquid (milk, water or cream) and vanilla.
      </p>
      <h3>Well, what makes it popular?</h3>
      <ul>
        <li>Sweet, rich and wonderfully classic.</li>
        <li>Quick and easy to prepare.</li>
        <li>Holds its shape well for piping and decorating.</li>
        <li>Perfect for those who love a traditional, sweeter icing.</li>
        <li>Cheaper than ones containing more butter or egg.</li>
        <li>Shelf-stable so lasts longer.</li>
      </ul>
      <p>
        <strong>Something to keep in mind:</strong> Because icing sugar is its
        main ingredient alongside butter, American buttercream can be quite
        sweet. The fine sugar particles can sometimes leave a slightly grainy
        texture, and for some people, it can feel a little too sweet or leave
        their teeth feeling like they've had quite enough sugar!
      </p>

      <h2>Swiss Meringue Buttercream</h2>
      <p>
        On the other hand, Swiss meringue buttercream is much different. At The
        Little Apron, it's our personal favourite!
      </p>
      <p>
        Made by gently heating pasteurised egg whites and caster sugar together
        before whipping them into a beautiful, fluffy meringue and gradually
        adding butter, it transforms into something incredibly smooth, light and
        silky.
      </p>
      <h3>And, what makes it special?</h3>
      <ul>
        <li>
          No icing sugar is used, giving it an exceptionally smooth texture.
        </li>
        <li>Less intensely sweet, with a delicate and balanced flavour.</li>
        <li>Silky, creamy and practically melts in your mouth.</li>
        <li>A beautiful finish that leaves a shiny look.</li>
        <li>
          Easier to create a seamless, smooth icing layer with fewer bubbles.
        </li>
      </ul>
      <p>
        Rather than the sweetness being the star of the show, Swiss meringue
        buttercream offers a more subtle, buttery flavour with your choice of
        additional flavourings. It's luxurious without being overpowering,
        making it a wonderful choice for those who prefer a more delicate
        sweetness.
      </p>
      <p>
        Yes, it may take longer to prepare, but it's worth the wait. You'll get
        the hang of it.
      </p>

      <h2>So, which one should you choose?</h2>
      <p>
        If you love a traditional, sweet icing, American buttercream might be
        just what you're looking for.
      </p>
      <p>
        But if you're after something smooth, elegant and less sugary, Swiss
        meringue buttercream is absolutely worth trying. It brings a beautiful
        balance to your cake, letting the sponge, fillings and flavours shine
        through.
      </p>
      <p>
        For us, it's all about creating a cake that's delicious from the very
        first bite, where you can taste all of the flavours – not just sugar. If
        this sounds like you, The Little Apron cakes could be the best way to
        satisfy your sweet tooth.
      </p>
      <p>
        Once you've tried it, you might never look at buttercream the same way
        again!
      </p>
    </>
  ),

  'cutting-cake-made-easy': (
    <>
      <p>
        You've ordered the cake, it's looking beautiful, and now comes the
        moment everyone has been waiting for… cutting the cake!
      </p>
      <p>
        But if you've ever found yourself wondering how to cut a tall cake
        neatly and how to cut the number of servings you need, you're not alone.
      </p>
      <p>
        We've put together a few handy tips to help you cut and serve your cake
        with confidence.
      </p>

      <h2>The secret to a beautiful cake slice</h2>
      <p>
        The trick to getting clean, neat slices is using the right knife and
        making sure your cake is at the right temperature.
      </p>
      <ul>
        <li>
          <strong>Use a long, sharp knife.</strong> A large, smooth-bladed knife
          works best for clean cuts.
        </li>
        <li>
          <strong>Warm your knife.</strong> Run it under hot water, then wipe it
          dry before cutting. The warmth helps the blade glide through the
          buttercream beautifully.
        </li>
        <li>
          <strong>Clean between cuts.</strong> Wipe your knife after each slice
          to keep those edges looking lovely.
        </li>
        <li>
          <strong>Bring your cake to room temperature.</strong> Buttercream
          tastes its best when it's not too cold. Take your cake out of the
          fridge 1 to 2 hours ahead of serving, depending on the heat of the
          day, and keep it out of direct sunlight so the icing and sponge can
          soften.
        </li>
      </ul>

      <h2>How do I make sure you get the servings you need?</h2>
      <p>
        If you're serving a crowd, forget cutting your cake into traditional
        wedges! There's a much easier way to get beautifully sized portions,
        especially when working with tall cakes. It's called the column method.
      </p>
      <h3>Step 1: Make your first straight cuts</h3>
      <p>
        Start by cutting straight across your cake in parallel lines, spacing
        them according to your desired serving size. Rather than cutting from
        the centre outwards, you're creating long strips or columns of cake.
      </p>
      <h3>Step 2: Remove a strip</h3>
      <p>
        Carefully tip one strip of cake and place it flat on a clean cutting
        board. This makes it much easier to cut into individual portions.
      </p>
      <h3>Step 3: Cut into individual servings</h3>
      <p>
        Cut across the strip in straight lines to create neat, even portions.
        You can adjust the size depending on whether you're serving
        dessert-sized pieces or smaller party portions.
      </p>
      <h3>Step 4: Repeat and serve</h3>
      <p>
        Continue working your way across the cake, cutting one strip at a time
        and dividing each into individual servings.
      </p>
      <p>
        If you use the column method, you can make the pieces even smaller,
        traditionally called event-style slab:
      </p>
      <ul>
        <li>Cut the parallel slice as you do for the column method.</li>
        <li>
          Then cut the slice long-ways into sticks (approx. 3–4 layers of the
          cake).
        </li>
        <li>
          Then cut the sticks into half again to get squares (approx. 1.5–2
          layers of the cake per piece).
        </li>
      </ul>
      <p>
        This method is particularly handy for wedding cakes, birthday cakes and
        larger celebrations, as it allows you to serve more people without
        cutting enormous wedges.
      </p>

      <h2>How many servings will I get?</h2>
      <p>
        The number of servings depends on the size and height of your cake, as
        well as how generously you cut each portion.
      </p>
      <p>
        For celebrations where cake is served alongside other desserts, smaller
        party-sized portions are often ideal. If cake is the main dessert, you
        might prefer a more generous slice.
      </p>
      <p>
        If you're unsure how many servings your cake will provide, we're always
        happy to help you choose the right size for your occasion.
      </p>
      <p>
        At the end of the day, cake is made for sharing, celebrating and
        enjoying. Don't worry about achieving absolute perfection with every
        slice. A little bit of cake, a lot of happiness, and people gathered
        together is what it's all about.
      </p>

      <h2>Which cake cutting method should you choose?</h2>
      <ul>
        <li>
          <strong>Large weddings or events:</strong> event-style slab/column
          method
          <span className="la-post-note">
            Though, at a catered venue wedding, ask if their team knows how to
            cut and serve the cake for the number of guests at your celebration.
          </span>
        </li>
        <li>
          <strong>Birthday parties and showers:</strong> column method or wedge
          method
        </li>
        <li>
          <strong>Small family celebrations:</strong> traditional wedge method
        </li>
      </ul>
      <p>
        No matter which method you choose, planning your cuts ahead of time will
        help make sure everyone that wants cake gets some and it is as mess-free
        as possible. Leftovers are perfect – a properly sealed cake can be
        frozen for up to 3 months.
      </p>
    </>
  ),
}
