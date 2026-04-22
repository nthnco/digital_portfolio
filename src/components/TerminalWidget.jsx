import styles from '../styles/TerminalWidget.module.css';

function TerminalWidget() {
  return (
    <div className={styles.terminal}>
      <div className={styles.header}>
        <div className={styles.dots}>
          <span className={styles.dotRed}></span>
          <span className={styles.dotYellow}></span>
          <span className={styles.dotGreen}></span>
        </div>
        <div className={styles.title}>nathan_so.py</div>
      </div>
      <div className={styles.code}>
        <div className={styles.line}>
          <span className={styles.keyword}>class</span>{' '}
          <span className={styles.className}>NathanSo</span>
          <span>:</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>    </span>
          <span className={styles.keyword}>def</span>{' '}
          <span className={styles.funcName}>__init__</span>
          <span>(self):</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>        </span>
          <span>self.school = </span>
          <span className={styles.string}>"CU Boulder"</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>        </span>
          <span>self.focus = </span>
          <span className={styles.string}>"ML & Full-Stack"</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>        </span>
          <span>self.gpa = </span>
          <span className={styles.keyword}>None</span>
          <span className={styles.comment}>  # ships &gt; grades</span>
        </div>
        <div className={styles.line}>&nbsp;</div>
        <div className={styles.line}>
          <span className={styles.indent}>    </span>
          <span className={styles.keyword}>def</span>{' '}
          <span className={styles.funcName}>stack</span>
          <span>(self):</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>        </span>
          <span className={styles.keyword}>return</span>
          <span> &#123;</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>            </span>
          <span className={styles.string}>"cloud"</span>
          <span>: </span>
          <span className={styles.string}>"AWS"</span>
          <span>,</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>            </span>
          <span className={styles.string}>"mobile"</span>
          <span>: </span>
          <span className={styles.string}>"React Native"</span>
          <span>,</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>            </span>
          <span className={styles.string}>"db"</span>
          <span>: </span>
          <span className={styles.string}>"Supabase"</span>
        </div>
        <div className={styles.line}>
          <span className={styles.indent}>        </span>
          <span>&#125;</span>
          <span className={styles.cursor}>█</span>
        </div>
      </div>
      <div className={styles.tags}>
        <span>Python</span>
        <span>React</span>
        <span>AWS</span>
        <span>PyTorch</span>
        <span>Supabase</span>
      </div>
    </div>
  );
}

export default TerminalWidget;
