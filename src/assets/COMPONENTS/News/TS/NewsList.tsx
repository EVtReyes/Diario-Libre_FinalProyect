import { useEffect, useState } from "react";

import {
  Getprofilebytoken,
  type ProfileResponse,
} from "../../../API/GetProfilebytoken";

import HeaderNews from "./HeaderNews";
import { Newscard } from "./NewsCard";

import { GetNews, type newsResponse } from "../../../API/News";

import { Input, Pagination } from "antd";
import "../CSS/NewsList.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSearch } from "@fortawesome/free-solid-svg-icons";

export const NewsList = () => {
  const [user, setuser] = useState<ProfileResponse>();
  const [news, setnews] = useState<newsResponse>();

  const [pages, setpages] = useState(1);
  const [pagesize, setpagesize] = useState(10);

  const [search, setsearch] = useState("");
  const [categoria] = useState();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      Getprofilebytoken().then((data) => {
        setuser(data);
      });
    }

    GetNews(pages, pagesize, categoria, search).then((data) => {
      setnews(data);
    });
  }, [pages, pagesize, search, categoria]);

  return (
    <>
      <div className="Header">
        <HeaderNews profile={user} />
      </div>

      <div className="search-right">
        <Input
          style={{ width: 200 }}
          placeholder="Buscar..."
          value={search}
          allowClear
          onChange={(e) => {
            setpages(1);
            setsearch(e.target.value);
          }}
        />
        <FontAwesomeIcon icon={faSearch} className="search-icon" />
      </div>

      <div className="content">
        {news?.data?.map((item) => (
          <Newscard key={item.noticiaId} card={item} />
        ))}
      </div>

      {/* Paginación */}
      <div className="pagination">
        <Pagination
          current={news?.page}
          showSizeChanger={false}
          pageSize={news?.pagesize}
          total={news?.total}
          onChange={(page, pageSize) => {
            setpages(page);
            setpagesize(pageSize);
          }}
        />
      </div>
    </>
  );
};
