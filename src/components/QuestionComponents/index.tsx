import dynamic from "next/dynamic";

// 1. 轻量级组件：保留原生同步引入 (为了 SSR 秒开和 SEO)
import QuestionTitle from "./QuestionTitle";
import QuestionParagraph from "./QuestionParagraph";
import QuestionInfo from "./QuestionInfo";

// 2. 交互型重组件：改为动态导入，并关闭 SSR (为了防报错和减小首屏体积)
const QuestionInput = dynamic(() => import("./QuestionInput"), { ssr: false });
const QuestionRadio = dynamic(() => import("./QuestionRadio"), { ssr: false });
const QuestionTextarea = dynamic(() => import("./QuestionTextarea"), {
  ssr: false,
});
const QuestionCheckbox = dynamic(() => import("./QuestionCheckbox"), {
  ssr: false,
});

type ComponentInfoType = {
  fe_id: string;
  type: string;
  // title: string
  isHidden: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  props: any;
};

export const getComponent = (comp: ComponentInfoType) => {
  const { fe_id, type, isHidden, props = {} } = comp;

  if (isHidden) return null;

  if (type === "questionInput") {
    return <QuestionInput fe_id={fe_id} props={props} />;
  }

  if (type === "questionRadio") {
    return <QuestionRadio fe_id={fe_id} props={props} />;
  }

  if (type === "questionTitle") {
    return <QuestionTitle {...props} />;
  }

  if (type === "questionParagraph") {
    return <QuestionParagraph {...props} />;
  }

  if (type === "questionInfo") {
    return <QuestionInfo {...props} />;
  }

  if (type === "questionTextarea") {
    return <QuestionTextarea fe_id={fe_id} props={props} />;
  }

  if (type === "questionCheckbox") {
    return <QuestionCheckbox fe_id={fe_id} props={props} />;
  }

  return null;
};
