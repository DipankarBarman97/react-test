import React from "react";
import PageHeader from "../Components/PageHeader";

const About = ({ theme }) => {
  return (
    <div
      className={`${theme === true ? "about-page-light" : "about-page-dark"}`}
    >
      <PageHeader
        title="Hello this is About Page"
        subTitle="Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa ipsum aliquid unde nihil excepturi blanditiis veritatis repellendus cupiditate saepe dolore."
      />

      <h2>Lorem ipsum dolor sit.</h2>
      <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quidem eaque
        dicta delectus. Debitis architecto nemo totam. Similique tempore
        doloremque quidem ad minus recusandae nesciunt rerum exercitationem
        facilis eveniet atque suscipit, asperiores maiores dicta dolore
        consequatur harum nisi, voluptatibus veniam explicabo. Accusantium
        commodi dignissimos tempore, repellat exercitationem dolore! Eum non
        quod quam velit officiis facilis vero, exercitationem ducimus
        dignissimos sit quaerat illum blanditiis odit itaque ipsa voluptas.
        Numquam neque dolores aut eius saepe velit voluptatem veniam soluta
        quisquam nisi, amet esse itaque facere tenetur in quae cumque natus,
        quos repudiandae maxime fugiat reiciendis iste ea est? Harum assumenda
        expedita eos perferendis dolorem veniam aspernatur eum, earum ipsa
        ullam, magnam optio incidunt voluptate pariatur ut rem mollitia
        architecto soluta asperiores amet. Perferendis ducimus consectetur error
        possimus tempore ratione alias nam consequatur veniam temporibus? A,
        adipisci omnis eligendi rerum sed maiores autem earum accusamus neque
        laudantium ipsa quibusdam veniam, quidem amet consequuntur. Earum est
        corporis itaque sapiente quo in quaerat qui corrupti sequi ut quasi
        laudantium, hic voluptas similique expedita, praesentium officiis neque,
        nisi cum adipisci excepturi id eum. Fugiat autem nam maiores magni
        architecto ducimus id, quia, tempore eos veniam tenetur. Corporis sit
        distinctio dolorum commodi quis praesentium exercitationem a sequi
        reiciendis.
      </p>
    </div>
  );
};

export default About;
