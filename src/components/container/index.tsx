import type {FC} from "react";

interface Props {
  children: React.ReactNode;
}

// HOC Higher Order Component
// Diğer component veya elementleri kapsayan ve kapsadığı elemenlere children prop'u ile erişen component'lere denir
const Container: FC<Props> = ({children}) => {
  return (
    <div className="padding-x max-width">
      <div className="home-error-container">{children}</div>
    </div>
  );
};

export default Container;
