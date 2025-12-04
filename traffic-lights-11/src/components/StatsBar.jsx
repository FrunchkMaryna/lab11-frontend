import PropTypes from "prop-types";

const StatsBar = ({ stats }) => {
  return (
    <div className="stats shadow w-full bg-base-200 mb-8">
      
      <div className="stat place-items-center">
        <div className="stat-title">Червоний</div>
        <div className="stat-value text-red-500">{stats.red}</div>
        <div className="stat-desc">Кліків</div>
      </div>
      
      <div className="stat place-items-center">
        <div className="stat-title">Жовтий</div>
        <div className="stat-value text-yellow-500">{stats.yellow}</div>
        <div className="stat-desc">Кліків</div>
      </div>
      
      <div className="stat place-items-center">
        <div className="stat-title">Зелений</div>
        <div className="stat-value text-green-500">{stats.green}</div>
        <div className="stat-desc">Кліків</div>
      </div>
      
    </div>
  );
};

StatsBar.propTypes = {
  stats: PropTypes.object.isRequired,
};

export default StatsBar;